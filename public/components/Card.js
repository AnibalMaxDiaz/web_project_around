export class Card {
    constructor(data, templateSelector, handleCardClick, handleLike, handleDelete, currentUserId) {
        this.data = data;
        this.templateSelector = templateSelector;
        this.handleCardClick = handleCardClick;
        this.handleLike = handleLike;
        this.handleDelete = handleDelete;
        this.currentUserId = currentUserId;
    }
    getTemplateElement() {
        const template = document.querySelector(this.templateSelector);
        if (!template) {
            throw new Error(`No se encontró la plantilla "${this.templateSelector}".`);
        }
        const cardElement = template.content.firstElementChild?.cloneNode(true);
        if (!(cardElement instanceof HTMLElement)) {
            throw new Error("La plantilla no contiene un elemento de tarjeta.");
        }
        return cardElement;
    }
    async updateLike(likeButton) {
        likeButton.disabled = true;
        try {
            this.data = await this.handleLike(this.data);
            likeButton.classList.toggle("card__like-button_is-active", this.data.isLiked);
        }
        catch (error) {
            console.error("No se pudo actualizar el me gusta:", error);
        }
        finally {
            likeButton.disabled = false;
        }
    }
    setEventListeners(cardElement, cardImage, likeButton, deleteButton) {
        likeButton.classList.toggle("card__like-button_is-active", this.data.isLiked);
        likeButton.addEventListener("click", () => {
            void this.updateLike(likeButton);
        });
        deleteButton.hidden = this.data.owner !== this.currentUserId;
        deleteButton.addEventListener("click", () => {
            this.handleDelete(this.data, () => cardElement.remove());
        });
        cardImage.addEventListener("click", () => {
            this.handleCardClick(this.data);
        });
    }
    getCardElement() {
        const cardElement = this.getTemplateElement();
        const cardTitle = cardElement.querySelector(".card__title");
        const cardImage = cardElement.querySelector(".card__image");
        const likeButton = cardElement.querySelector(".card__like-button");
        const deleteButton = cardElement.querySelector(".card__delete-button");
        if (!cardTitle || !cardImage || !likeButton || !deleteButton) {
            throw new Error("La plantilla de tarjeta no contiene todos sus elementos.");
        }
        cardTitle.textContent = this.data.name;
        cardImage.src = this.data.link;
        cardImage.alt = this.data.name;
        this.setEventListeners(cardElement, cardImage, likeButton, deleteButton);
        return cardElement;
    }
}
