import type { User } from "@/context/use-user";
import { io, Socket } from "socket.io-client";
import { type Rank, type Suit } from "@/components/pokercard";
// API 基礎 URL
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

// 初始化 Socket.IO 客户端
export const socket: Socket = io(API_BASE_URL, {
  autoConnect: false, // 手动控制连接
  withCredentials: true, // 如果需要发送凭证（如 cookies）
  transports: ['websocket', 'polling'], // Allow fallback to polling
  // reconnection: true, // 預設為 true
  // reconnectionAttempts: 5, // 最多嘗試 5 次
  // reconnectionDelay: 1000, // 初次重連延遲 1 秒
  // reconnectionDelayMax: 5000 // 最大延遲 5 秒
});

// 獲取用戶資訊
export const fetchUserInfo = async (): Promise<User | void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/user`, {
      method: "GET",
      credentials: "include",
    });
    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      return;
    }
  } catch (error) {
    console.log("fetchUserInfo: failed", error);
    return;
  }
};

// 定義統一的 API 回應型別
interface ApiResponse {
  success: boolean;
  message: string;
  room_id?: string; // createRoom 專用
  game_type?: string; // createRoom 專用
  options?: Record<string, unknown>; // createRoom 專用
}

export const logoutUser = async (): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/logout`, {
      method: "POST",
      credentials: "include",
    });
    if (response.ok) {
      return;
    } else {
      return Promise.reject();
    }
  } catch (error) {
    console.log("logout: failed", error);
    return Promise.reject();
  }
};

// 定義房間 API 請求的資料型別
interface CreateRoomRequest {
  game_type: string; // 遊戲類型
  options: Record<string, unknown>; // 房間選項
}

interface JoinRoomRequest {
  roomId: string; // 房間 ID
}

interface LeaveRoomRequest {
  roomId: string; // 房間 ID
}

// 錯誤處理函數
const handleApiError = async (response: Response): Promise<ApiResponse> => {
  if (!response.ok) {
    try {
      const data: ApiResponse = await response.json();
      return {
        success: false,
        message:
          data.message || `API request failed with status ${response.status}`,
      };
    } catch {
      return {
        success: false,
        message: `Network error: ${response.statusText}`,
      };
    }
  }
  return response.json();
};

// API 函數：創建房間
export const createRoom = async ({
  game_type,
  options,
}: CreateRoomRequest): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/rooms`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ game_type, options }),
    });
    return handleApiError(response);
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Network error",
    };
  }
};

// API 函數：加入房間
export const joinRoom = async ({
  roomId,
}: JoinRoomRequest): Promise<ApiResponse> => {
  try {
    console.log(`${API_BASE_URL}/api/rooms/${roomId}/join`);
    const response = await fetch(`${API_BASE_URL}/api/rooms/${roomId}/join`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ roomId }),
    });
    return handleApiError(response);
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Network error",
    };
  }
};

// API 函數：離開房間
export const leaveRoom = async ({
  roomId,
}: LeaveRoomRequest): Promise<ApiResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/rooms/leave`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ roomId }),
    });
    return handleApiError(response);
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Network error",
    };
  }
};

export interface PublicPlayerData {
  sid: string;
  name: string;
  chips: number;
  current_bet: number;
  bet_in_current_street: number;
  is_active_in_round: boolean;
  is_all_in: boolean;
  has_acted_this_street: boolean;
  hand: { rank: Rank; suit: Suit }[]; // 玩家的手牌，可能為空（非本人或非 showdown 階段）
}
interface GameOptions {
  buy_in: number;
  small_blind: number;
  big_blind: number;
  timeout_seconds: number;
}

export interface GameState {
  room_id: string;
  game_type: string;
  is_game_in_progress: boolean;
  players: PublicPlayerData[];
  community_cards: { rank: Rank; suit: Suit }[];
  pot: number;
  current_turn_sid: string | null;
  current_street_bet_to_match: number;
  min_next_raise_increment: number;
  game_phase: string | null;
  dealer_sid_for_display: string | null;
  round_active_players_sids_in_order_DEBUG: string[];
  options: GameOptions;
  player_id: string;
  host_id: string;
  message?: string;
}

/**
 * The function `StartGame` sends a request to start a game in a specific room and returns a promise
 * with a success status.
 * @param {string} room_id - The `StartGame` function takes a `room_id` parameter of type string. This
 * function emits a "start_game_request" event with the `room_id` to the socket server and expects a
 * response with a boolean `success` value. The function returns a Promise that resolves with an object
 * containing
 * @returns A Promise is being returned, which resolves to an object with a `success` property of type
 * boolean.
 */
export function StartGame(room_id: string): Promise<{ success: boolean }> {
  return new Promise((resolve) => {
    socket.emit(
      "start_game_request",
      { room_id },
      (response: { success: boolean }) => {
        resolve(response);
      }
    );
  });
}