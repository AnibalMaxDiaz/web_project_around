export class Api {
    constructor(options) {
        this.baseUrl = options.baseUrl;
        this.headers = options.headers;
    }
    async request(path, options = {}) {
        const response = await fetch(`${this.baseUrl}${path}`, {
            ...options,
            headers: { ...this.headers, ...options.headers },
        });
        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }
        return (await response.json());
    }
    async getUserInfo() {
        return await this.request("/users/me");
    }
    async getInitialCards() {
        return await this.request("/cards");
    }
    async updateUserInfo(userData) {
        return await this.request("/users/me", {
            method: "PATCH",
            body: JSON.stringify(userData),
        });
    }
    async updateAvatar(avatarData) {
        return await this.request("/users/me/avatar", {
            method: "PATCH",
            body: JSON.stringify(avatarData),
        });
    }
    async addCard(cardData) {
        return await this.request("/cards", {
            method: "POST",
            body: JSON.stringify(cardData),
        });
    }
    async deleteCard(cardId) {
        await this.request(`/cards/${cardId}`, { method: "DELETE" });
    }
    async changeLikeStatus(cardId, isLiked) {
        const method = isLiked ? "PUT" : "DELETE";
        return await this.request(`/cards/${cardId}/likes`, { method });
    }
}
