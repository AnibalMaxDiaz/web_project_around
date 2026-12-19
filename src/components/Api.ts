import type {ApiOptions, UserData} from "../types.js";

export class Api {
  private baseUrl: string;
  private headers: {
    authorization: string;
    "Content-Type": string;
  };

  constructor(options: ApiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

   getUserInfo = async (): Promise<UserData> => {
    try {
      const response = await fetch(`${this.baseUrl}/users/me`, {
        method: "GET",
        headers: this.headers,
       });

       if (!response.ok) {
         throw new Error(`HTTP ${response.status}`);
       }

       return await response.json() as UserData;
    }catch (error) {
        throw new Error(`Error al obtener la información del usuario: ${error}`);
      }   
      
}
}