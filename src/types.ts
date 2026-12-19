export interface CardData {
  name: string;
  link: string;
}

export interface FormValues {
  [key: string]: string;
}

export interface UserData {
  name: string;
  description: string;
}

export interface ApiOptions {
  baseUrl: string;
  headers: {
    authorization: string;
    "Content-Type": string;
  }
}
