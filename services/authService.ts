
import { API_ROOT, CURRENT_DOMAIN } from '../config';
import { dbUtils } from '../utils/indexedDB';

// Types based on the provided JSON response
export interface LoginResponseData {
  userId: number;
  username: string;
  realName: string;
  email: string;
  avatar: string | null;
  roles: string[];
  permissions: string[];
  permissionList: any[];
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  // Extended fields for the demo
  nickname?: string;
  birthday?: string;
  organization?: string;
  position?: string;
  gender?: number; // 0-Secret 1-Male 2-Female
  phone?: string;
  wechat?: string;
  contact?: {
    wechat?: string;
    phone?: string;
    email?: string;
  };
}

export interface UserDetailData {
  id: number;
  username: string;
  realName: string;
  email: string;
  phone: string;
  avatar: string;
  birthday: string;
  company: string;
  position: string;
  gender: number;
  wechat: string;
  password?: string;
}

export interface LeaderboardEntry {
  username: string;
  nickname: string;
  avatar: string | null;
  score: number; // Cluster count
  timestamp: number;
}

export interface GameType {
  gameTypeId: number;
  gameName: string;
}

export interface ApiResponse {
  code: number;
  message: string;
  data: LoginResponseData;
  timestamp: number;
}

// Legacy Auth Base URL (Preserving existing logic for login)
const BASE_URL = `${API_ROOT}/api`;

// Promise chain to serialize score saves
let scoreSaveQueue = Promise.resolve();

// Keys for token management
const KEY_TOKEN_TIMESTAMP = 'xer_token_timestamp';
const KEY_TOKEN_EXPIRES = 'xer_token_expires';

// --- Global Avatar Blob Cache (Memory) ---
// Prevents hitting IndexedDB for the same URL repeatedly in a session
const blobUrlCache = new Map<string, string>();

// Helper to check 401 and trigger logout event
const handleAuthError = (response: Response) => {
  if (response.status === 401) {
    // Dispatch a custom event that Navbar can listen to
    window.dispatchEvent(new Event('xer-auth-expired'));
    throw new Error('登录已过期，请重新登录');
  }
  return response;
};

// --- Helper: Load Image from IndexedDB or Network ---
// Returns a Blob URL (blob:http://...) which is lightweight
// Added `bustCache` parameter to force refresh from network
const loadImage = async (url: string, bustCache: boolean = false): Promise<string> => {
  if (!url) return '';
  if (url.startsWith('data:')) return url; // Already Base64 (legacy support)
  if (url.startsWith('blob:')) return url; // Already Blob URL

  // If busting cache, remove from memory and IDB
  if (bustCache) {
      blobUrlCache.delete(url);
      await dbUtils.deleteImage(url);
  }

  // 1. Check Memory Cache first
  if (blobUrlCache.has(url)) {
    return blobUrlCache.get(url)!;
  }

  // Construct full URL
  const fullUrl = url.startsWith('http') ? url : `${CURRENT_DOMAIN}${url}`;

  try {
    // 2. Check IndexedDB (if not busted)
    if (!bustCache) {
        const cachedBlob = await dbUtils.getImage(fullUrl);
        if (cachedBlob) {
          const blobUrl = URL.createObjectURL(cachedBlob);
          blobUrlCache.set(url, blobUrl);
          return blobUrl;
        }
    }

    // 3. Fetch from Network
    const token = localStorage.getItem('token');
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = token;

    // Add cache busting timestamp to query if forcing network
    const fetchUrl = bustCache ? `${fullUrl}?t=${Date.now()}` : fullUrl;

    const response = await fetch(fetchUrl, { headers });
    if (!response.ok) throw new Error('Image fetch failed');

    const blob = await response.blob();
    
    // 4. Save to IndexedDB (Update cache)
    await dbUtils.saveImage(fullUrl, blob);

    // 5. Return Blob URL
    const blobUrl = URL.createObjectURL(blob);
    blobUrlCache.set(url, blobUrl);
    return blobUrl;

  } catch (error) {
    console.warn("Avatar loading failed, falling back to original URL:", error);
    // Return original URL so <img> tag can try to load it normally
    return fullUrl;
  }
};

export const authService = {
  /**
   * Login user and save details to localStorage
   */
  login: async (username: string, password: string): Promise<LoginResponseData> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const result: ApiResponse = await response.json();

      if (result.code === 20000) {
        let data = result.data;

        // --- Mock Extension: Merge with locally stored extended profile if exists ---
        const storedExtended = localStorage.getItem(`profile_ext_${data.username}`);
        if (storedExtended) {
            data = { ...data, ...JSON.parse(storedExtended) };
        } else {
            // Default mock data for new users if not provided
            data.nickname = data.realName || data.username;
            if(!data.organization) data.organization = 'QuantNova';
            if(!data.position) data.position = 'Researcher';
            if(data.gender === undefined) data.gender = 1;
        }

        // 1. Construct and save the combined Token
        const fullToken = `${data.tokenType} ${data.accessToken}`;
        localStorage.setItem('token', fullToken);

        // 2. Save Token Timestamp and Expiry for client-side validation
        localStorage.setItem(KEY_TOKEN_TIMESTAMP, String(Date.now()));
        const expiry = data.expiresIn > 0 ? data.expiresIn : 86400; 
        localStorage.setItem(KEY_TOKEN_EXPIRES, String(expiry));

        // 3. Save individual fields
        localStorage.setItem('userId', String(data.userId));
        localStorage.setItem('roles', JSON.stringify(data.roles));
        localStorage.setItem('permissions', JSON.stringify(data.permissions));
        localStorage.setItem('permissionList', JSON.stringify(data.permissionList));

        // 4. Save User Info (Store ORIGINAL URL in localStorage, not Base64/Blob)
        localStorage.setItem('userInfo', JSON.stringify(data));

        // 5. Trigger background caching for avatar
        if (data.avatar) {
            loadImage(data.avatar).then(blobUrl => {
                // Update the runtime data object with the displayable blob URL
                console.debug("Avatar cached to IDB");
            });
        }

        // 6. Check and sync pending score
        const pendingScore = Number(localStorage.getItem('xer_pending_score') || 0);
        if (pendingScore > 0) {
            authService.saveScore(pendingScore, 1);
            localStorage.removeItem('xer_pending_score');
        }

        return data;
      } else {
        throw new Error(result.message || 'Login failed');
      }
    } catch (error: any) {
      console.error('Login Error:', error);

      // --- DEMO FALLBACK: Mock Login for Admin if Backend Fails ---
      // This allows the demo to function even if the test server is unreachable or credentials changed
      if (username === 'admin' && password === 'admin123') {
          console.warn("Falling back to Mock Admin Login due to API error");
          
          let mockData: LoginResponseData = {
              userId: 1,
              username: 'admin',
              realName: '测试账户',
              nickname: '测试账户',
              email: 'admin@quantnova.ai',
              avatar: null, // No avatar for mock
              roles: ['admin'],
              permissions: [
                '*:*:*',
                // Workbenches
                'studio:TAIscoring', 'studio:evolutionEngine', 'studio:dataFactory', 
                'studio:pipelineAssembly', 'studio:AIfoundation', 'studio:spiderFoundation', 
                'studio:managementCenter', 'studio:coo', 'studio:pms', 'studio:accuracyTracking',
                // System Products
                'product:xDe', 'product:xDL', 'product:RAS', 
                'product:AIOCR', 'product:xDoc',
                // Data Products
                'product:QuantNova', 'product:xSCMD',
                // Module Products
                'product:xMI',
                // Customer Cases
                'customerCase:regulation:regulatorIndependentDirector',
                'customerCase:government:govPolicyAnalysis',
                'customerCase:government:govIndustryInsight',
                'customerCase:bank:bankContractAbnormal',
                'customerCase:bank:bankContractCore',
                'customerCase:bank:bankIndustryInsightRisk',
                'customerCase:bank:bankPolicyAnalysisRisk',
                'customerCase:bank:bankCompanyScreening',
                'customerCase:bank:bankChainAnalysis',
                'customerCase:bank:bankForesightAi',
                'customerCase:bank:bankQuantnovaRisk',
                'customerCase:bank:bankIndustryInsightMarketing',
                'customerCase:bank:bankQuantnovaMarketing',
                'customerCase:securities:brokerOcr',
                'customerCase:securities:brokerIpoRisk',
                'customerCase:securities:brokerContractAbnormal',
                'customerCase:securities:brokerContractGen',
                'customerCase:securities:brokerForesightAi',
                'customerCase:securities:brokerQuantnova',
                'customerCase:securities:brokerExecutiveData',
                'customerCase:enterprise:enterpriseForesightAi',
                'customerCase:enterprise:enterpriseQuantnova'
              ],
              permissionList: [],
              accessToken: 'mock-token-' + Date.now(),
              tokenType: 'Bearer',
              expiresIn: 86400,
              organization: '德勤风驭',
              position: '数据工程师',
              gender: 1,
              phone: '1860055xxxx',
              wechat: 'weixinxxxxxx'
          };

          // Apply local extensions if any
          const storedExtended = localStorage.getItem(`profile_ext_${mockData.username}`);
          if (storedExtended) {
              mockData = { ...mockData, ...JSON.parse(storedExtended) };
          }

          localStorage.setItem('token', `${mockData.tokenType} ${mockData.accessToken}`);
          localStorage.setItem(KEY_TOKEN_TIMESTAMP, String(Date.now()));
          localStorage.setItem(KEY_TOKEN_EXPIRES, String(86400));
          localStorage.setItem('userId', String(mockData.userId));
          localStorage.setItem('roles', JSON.stringify(mockData.roles));
          localStorage.setItem('permissions', JSON.stringify(mockData.permissions));
          localStorage.setItem('permissionList', JSON.stringify(mockData.permissionList));
          localStorage.setItem('userInfo', JSON.stringify(mockData));

          return mockData;
      }

      throw new Error(error.message || 'Network error occurred');
    }
  },

  /**
   * Check if the current token is valid based on time
   */
  checkTokenValidity: (): boolean => {
    const timestamp = localStorage.getItem(KEY_TOKEN_TIMESTAMP);
    const expiresIn = localStorage.getItem(KEY_TOKEN_EXPIRES);
    
    if (!timestamp || !expiresIn) return false;

    const now = Date.now();
    const loginTime = Number(timestamp);
    const duration = Number(expiresIn) * 1000;

    if (now > (loginTime + duration - 10000)) {
        return false;
    }
    return true;
  },

  /**
   * Get User Detail by ID
   * @param bustCache Force refresh of avatar from network
   */
  getUserDetail: async (userId: string | number, bustCache: boolean = false): Promise<UserDetailData> => {
    const token = localStorage.getItem('token');
    
    // Fallback for mock token
    if (token?.includes('mock-token')) {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            return JSON.parse(userInfo) as UserDetailData;
        }
    }

    const response = await fetch(`${API_ROOT}/sys_user/detail/${userId}`, {
      method: 'GET',
      headers: {
        'Authorization': token || '',
      }
    }).then(handleAuthError);

    const res = await response.json();
    if (res.code === 20000) {
      const userData = res.data;
      
      // Resolve Avatar to Blob URL for display
      if (userData.avatar) {
          userData.avatar = await loadImage(userData.avatar, bustCache);
      }
      
      return userData;
    }
    throw new Error(res.message || 'Failed to fetch user details');
  },

  /**
   * Expose the avatar loader for components (e.g. Navbar)
   */
  loadUserAvatar: async (url: string, bustCache: boolean = false): Promise<string> => {
      return loadImage(url, bustCache);
  },

  /**
   * Save User Info
   */
  saveUserInfo: async (data: any) => {
    const token = localStorage.getItem('token');
    
    // Fallback for mock user
    if (token?.includes('mock-token')) {
        return authService.updateProfile(data);
    }

    const response = await fetch(`${API_ROOT}/sys_user/save_user_info`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token || '',
      },
      body: JSON.stringify(data)
    }).then(handleAuthError);
    
    return response.json();
  },

  /**
   * Upload Avatar
   */
  uploadAvatar: async (file: File) => {
    const token = localStorage.getItem('token');
    
    // Mock upload for mock token
    if (token?.includes('mock-token')) {
        const reader = new FileReader();
        return new Promise((resolve) => {
            reader.onload = () => {
               resolve({ code: 20000, data: { url: reader.result } }); 
            };
            reader.readAsDataURL(file);
        });
    }

    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_ROOT}/sys_user/upload_avatar`, {
      method: 'POST',
      headers: {
        'Authorization': token || '',
      },
      body: formData
    }).then(handleAuthError);
    
    return response.json();
  },

  /**
   * Update current user profile (Mock persistence)
   */
  updateProfile: (updatedData: Partial<LoginResponseData>): LoginResponseData | null => {
    const currentStr = localStorage.getItem('userInfo');
    if (!currentStr) return null;
    
    const current = JSON.parse(currentStr) as LoginResponseData;
    const newData = { ...current, ...updatedData };
    
    localStorage.setItem('userInfo', JSON.stringify(newData));
    localStorage.setItem(`profile_ext_${current.username}`, JSON.stringify(updatedData));
    
    return newData;
  },

  /**
   * Accumulate and Save Score to DB
   */
  saveScore: (delta: number, gameTypeId: number = 1) => {
    scoreSaveQueue = scoreSaveQueue.then(async () => {
      const userStr = localStorage.getItem('userInfo');
      const token = localStorage.getItem('token');

      if (!userStr) {
          const currentPending = Number(localStorage.getItem('xer_pending_score') || 0);
          localStorage.setItem('xer_pending_score', String(currentPending + delta));
          return;
      }
      
      const user = JSON.parse(userStr) as LoginResponseData;

      // Mock score save
      if (token?.includes('mock-token')) {
          console.log(`[Mock] Saving score delta: ${delta} for ${user.username}`);
          return;
      }

      try {
          const checkResponse = await fetch(`${API_ROOT}/game_score/user/${user.userId}?gameTypeId=${gameTypeId}`, {
              method: 'GET',
              headers: { 'Authorization': token || '' }
          }).then(handleAuthError);
          
          const checkResult = await checkResponse.json();
          
          let existingId: number | null = null;
          let currentTotalScore = 0;

          if (checkResult.code === 20000) {
              if (Array.isArray(checkResult.data) && checkResult.data.length > 0) {
                  const record = checkResult.data[0];
                  existingId = record.id;
                  currentTotalScore = record.score || 0;
              } else if (checkResult.data && !Array.isArray(checkResult.data)) {
                  const record = checkResult.data;
                  existingId = record.id;
                  currentTotalScore = record.score || 0;
              }
          }

          const newTotalScore = currentTotalScore + delta;

          // Important: Send the ORIGINAL avatar path/url stored in localStorage, 
          // NOT the blob URL that might be in the runtime state.
          let avatarPayload = user.avatar || '';
          
          const payload: any = {
              userId: user.userId,
              realName: user.realName || user.nickname || user.username,
              username: user.username,
              avatar: avatarPayload,
              score: newTotalScore,
              gameTypeId: gameTypeId
          };

          if (existingId) {
              payload.id = existingId;
          }

          await fetch(`${API_ROOT}/game_score/save`, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Authorization': token || ''
              },
              body: JSON.stringify(payload)
          }).then(handleAuthError);

      } catch (e) {
          console.warn("Offline mode: Saving score locally due to network error.");
          
          // Fallback: Update local leaderboard cache so the user sees progress
          try {
              const currentLeaderboard = await dbUtils.getLeaderboard(gameTypeId) || [];
              const userIndex = currentLeaderboard.findIndex((u: any) => u.username === user.username);
              
              if (userIndex >= 0) {
                  // Update existing score
                  currentLeaderboard[userIndex].score += delta;
                  currentLeaderboard[userIndex].timestamp = Date.now();
              } else {
                  // Add new entry
                  currentLeaderboard.push({
                      username: user.username,
                      realName: user.realName || user.nickname || user.username,
                      avatar: user.avatar, // Use original URL
                      score: delta,
                      timestamp: Date.now()
                  });
              }
              
              // Sort by score descending
              currentLeaderboard.sort((a: any, b: any) => (b.score || 0) - (a.score || 0));
              
              await dbUtils.saveLeaderboard(gameTypeId, currentLeaderboard);
          } catch (dbError) {
              console.warn("Failed to update local leaderboard cache", dbError);
          }
      }
    }).catch(err => {
      console.warn("Score save queue warning:", err);
    });
  },

  getGameTypes: async (): Promise<GameType[]> => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_ROOT}/game_type/list`, {
          method: 'GET',
          headers: {
            'Authorization': token || ''
          }
      }).then(handleAuthError);

      const result = await response.json();
      if (result.code === 20000 && Array.isArray(result.data)) {
        return result.data;
      }
      return [];
    } catch (e) {
      console.error("Failed to fetch game types", e);
      return [];
    }
  },

  /**
   * Get Global Top 10 with Network First Strategy
   * Logic: Try Fetch API -> (If Success) Save to IDB & Return -> (If Fail) Check IDB -> Return
   */
  getLeaderboard: async (gameTypeId: number = 1): Promise<LeaderboardEntry[]> => {
    // Helper to process list (map format & hydrate avatars)
    const processList = async (rawList: any[]) => {
        const list: LeaderboardEntry[] = rawList.map((item: any) => ({
          username: item.username,
          nickname: item.realName || item.username,
          avatar: item.avatar, // Original URL
          score: item.score,
          timestamp: new Date(item.timestamp).getTime()
        }));

        // Parallel Avatar Loading (Resolves URLs to Blob URLs via IDB/Cache)
        await Promise.all(list.map(async (entry) => {
            if (entry.avatar) {
                entry.avatar = await loadImage(entry.avatar);
            }
        }));
        return list;
    };

    // 1. Try fetching from Network FIRST
    try {
      const response = await fetch(`${API_ROOT}/game_score/ranking?gameTypeId=${gameTypeId}&limit=10`);
      if (response.ok) {
          const result = await response.json();
          if (result.code === 20000 && Array.isArray(result.data)) {
            const rawList = result.data;
            // Update cache with fresh data
            await dbUtils.saveLeaderboard(gameTypeId, rawList);
            return processList(rawList);
          }
      }
    } catch (e) {
      console.warn("Leaderboard API failed, falling back to cache.", e);
    }

    // 2. Fallback to IndexedDB if Network Failed
    try {
        const cachedRaw = await dbUtils.getLeaderboard(gameTypeId);
        if (cachedRaw && cachedRaw.length > 0) {
            return processList(cachedRaw);
        }
    } catch (e) {
        console.error("Failed to read leaderboard from cache", e);
    }

    return [];
  },

  /**
   * Get My Top 5 Scores
   * Now ASYNC because it reads from IndexedDB (fallback)
   */
  getMyBestScores: async (gameTypeId: number = 1): Promise<LeaderboardEntry[]> => {
    const userStr = localStorage.getItem('userInfo');
    if (!userStr) return [];
    const user = JSON.parse(userStr) as LoginResponseData;

    const rawList = await dbUtils.getLeaderboard(gameTypeId);
    
    if (rawList && Array.isArray(rawList)) {
       const myList = rawList
        .filter((r: any) => r.username === user.username)
        .map((item: any) => ({
            username: item.username,
            nickname: item.realName || item.username,
            avatar: item.avatar, 
            score: item.score,
            timestamp: new Date(item.timestamp).getTime()
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
        
       if (myList.length > 0) return myList;
    }

    return []; 
  },

  changePassword: async (params: {oldPassword: string, newPassword: string, reNewPassword: string}) => {
    const token = localStorage.getItem('token');
    
    // Mock change password
    if (token?.includes('mock-token')) {
        return { code: 20000, message: 'Password updated successfully (Mock)' };
    }

    const response = await fetch(`${API_ROOT}/sys_user/update_password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token || '',
      },
      body: JSON.stringify(params)
    }).then(handleAuthError);
    return response.json();
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    try {
      const token = localStorage.getItem('token');
      // Skip API logout for mock token
      if (token && !token.includes('mock-token')) {
        await fetch(`${BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': token 
          },
        });
      }
    } catch (error) {
      console.warn("Logout API call failed", error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('userInfo');
      localStorage.removeItem('userId');
      localStorage.removeItem('roles');
      localStorage.removeItem('permissions');
      localStorage.removeItem('permissionList');
      localStorage.removeItem(KEY_TOKEN_TIMESTAMP);
      localStorage.removeItem(KEY_TOKEN_EXPIRES);
      
      // Clear memory caches
      blobUrlCache.clear();
      // Optional: Clear IndexedDB Cache on logout?
      // dbUtils.clearCache(); 
    }
  },

  /**
   * Check if user is currently logged in
   * RETURNS RAW USER INFO (Relative Path Avatar)
   */
  getCurrentUser: (): LoginResponseData | null => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        const user = JSON.parse(userInfo);
        return user;
      } catch (e) {
        return null;
      }
    }
    return null;
  }
};
