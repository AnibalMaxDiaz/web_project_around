export interface CardFormData {
  name: string;
  link: string;
}

export interface CardData extends CardFormData {
  _id: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface UserFormData {
  name: string;
  about: string;
}

export interface AvatarFormData {
  avatar: string;
}

export interface UserData extends UserFormData, AvatarFormData {
  _id: string;
}

export interface FormValues {
  [key: string]: string;
}

export interface ApiOptions {
  baseUrl: string;
  headers: {
    authorization: string;
    "Content-Type": string;
  };
}
