export class Api {
    constructor(options) {
        this.getUserInfo = async () => {
            try {
                const response = await fetch(`${this.baseUrl}/users/me`, {
                    method: "GET",
                    headers: this.headers,
                });
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return await response.json();
            }
            catch (error) {
                throw new Error(`Error al obtener la información del usuario: ${error}`);
            }
        };
        this.baseUrl = options.baseUrl;
        this.headers = options.headers;
    }
}
