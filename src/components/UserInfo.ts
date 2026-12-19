import type { UserFormData, UserData } from "../types.js";

export interface UserInfoSelectors {
  nameSelector: string;
  descriptionSelector: string;
  avatarSelector: string;
}

export class UserInfo {
  private readonly nameElement: HTMLElement;
  private readonly descriptionElement: HTMLElement;
  private readonly avatarElement: HTMLImageElement;

  constructor({
    nameSelector,
    descriptionSelector,
    avatarSelector,
  }: UserInfoSelectors) {
    const nameElement = document.querySelector<HTMLElement>(nameSelector);
    const descriptionElement =
      document.querySelector<HTMLElement>(descriptionSelector);
    const avatarElement =
      document.querySelector<HTMLImageElement>(avatarSelector);

    if (!nameElement || !descriptionElement || !avatarElement) {
      throw new Error("No se encontraron los elementos de información del usuario.");
    }

    this.nameElement = nameElement;
    this.descriptionElement = descriptionElement;
    this.avatarElement = avatarElement;
  }

  public getUserInfo(): UserFormData {
    return {
      name: this.nameElement.textContent ?? "",
      about: this.descriptionElement.textContent ?? "",
    };
  }

  public setUserInfo(userData: UserData): void {
    this.nameElement.textContent = userData.name;
    this.descriptionElement.textContent = userData.about;
    this.avatarElement.src = userData.avatar;
    this.avatarElement.alt = `Foto de perfil de ${userData.name}`;
  }
}
