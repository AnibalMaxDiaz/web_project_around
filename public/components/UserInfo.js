export class UserInfo {
    constructor({ nameSelector, descriptionSelector, avatarSelector, }) {
        const nameElement = document.querySelector(nameSelector);
        const descriptionElement = document.querySelector(descriptionSelector);
        const avatarElement = document.querySelector(avatarSelector);
        if (!nameElement || !descriptionElement || !avatarElement) {
            throw new Error("No se encontraron los elementos de información del usuario.");
        }
        this.nameElement = nameElement;
        this.descriptionElement = descriptionElement;
        this.avatarElement = avatarElement;
    }
    getUserInfo() {
        return {
            name: this.nameElement.textContent ?? "",
            about: this.descriptionElement.textContent ?? "",
        };
    }
    setUserInfo(userData) {
        this.nameElement.textContent = userData.name;
        this.descriptionElement.textContent = userData.about;
        this.avatarElement.src = userData.avatar;
        this.avatarElement.alt = `Foto de perfil de ${userData.name}`;
    }
}
