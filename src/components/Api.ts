import type {
  ApiOptions,
  AvatarFormData,
  CardData,
  CardFormData,
  UserData,
  UserFormData,
} from "../types.js";

export class Api {
  private baseUrl: string;
  private readonly headers: ApiOptions["headers"];

  constructor(options: ApiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  private async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      headers: { ...this.headers, ...options.headers },
    });

    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    return (await response.json()) as T;
  }

  public async getUserInfo(): Promise<UserData> {
    return await this.request<UserData>("/users/me");
  }

  public async getInitialCards(): Promise<CardData[]> {
    return await this.request<CardData[]>("/cards");
  }

  public async updateUserInfo(userData: UserFormData): Promise<UserData> {
    return await this.request<UserData>("/users/me", {
      method: "PATCH",
      body: JSON.stringify(userData),
    });
  }

  public async updateAvatar(avatarData: AvatarFormData): Promise<UserData> {
    return await this.request<UserData>("/users/me/avatar", {
      method: "PATCH",
      body: JSON.stringify(avatarData),
    });
  }

  public async addCard(cardData: CardFormData): Promise<CardData> {
    return await this.request<CardData>("/cards", {
      method: "POST",
      body: JSON.stringify(cardData),
    });
  }

  public async deleteCard(cardId: string): Promise<void> {
    await this.request<unknown>(`/cards/${cardId}`, { method: "DELETE" });
  }

  public async changeLikeStatus(
    cardId: string,
    isLiked: boolean,
  ): Promise<CardData> {
    const method = isLiked ? "PUT" : "DELETE";
    return await this.request<CardData>(`/cards/${cardId}/likes`, { method });
  }
}