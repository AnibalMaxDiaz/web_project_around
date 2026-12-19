import type { CardData } from "../types.js";

type LikeHandler = (data: CardData) => Promise<CardData>;
type DeleteHandler = (data: CardData, removeCard: () => void) => void;

export class Card {
  private data: CardData;
  private readonly templateSelector: string;
  private readonly handleCardClick: (data: CardData) => void;
  private readonly handleLike: LikeHandler;
  private readonly handleDelete: DeleteHandler;
  private readonly currentUserId: string;

  constructor(
    data: CardData,
    templateSelector: string,
    handleCardClick: (data: CardData) => void,
    handleLike: LikeHandler,
    handleDelete: DeleteHandler,
    currentUserId: string,
  ) {
    this.data = data;
    this.templateSelector = templateSelector;
    this.handleCardClick = handleCardClick;
    this.handleLike = handleLike;
    this.handleDelete = handleDelete;
    this.currentUserId = currentUserId;
  }

  private getTemplateElement(): HTMLElement {
    const template = document.querySelector<HTMLTemplateElement>(
      this.templateSelector,
    );

    if (!template) {
      throw new Error(`No se encontró la plantilla "${this.templateSelector}".`);
    }

    const cardElement = template.content.firstElementChild?.cloneNode(true);

    if (!(cardElement instanceof HTMLElement)) {
      throw new Error("La plantilla no contiene un elemento de tarjeta.");
    }

    return cardElement;
  }

  private async updateLike(
    likeButton: HTMLButtonElement,
  ): Promise<void> {
    likeButton.disabled = true;

    try {
      this.data = await this.handleLike(this.data);
      likeButton.classList.toggle(
        "card__like-button_is-active",
        this.data.isLiked,
      );
    } catch (error) {
      console.error("No se pudo actualizar el me gusta:", error);
    } finally {
      likeButton.disabled = false;
    }
  }

  private setEventListeners(
    cardElement: HTMLElement,
    cardImage: HTMLImageElement,
    likeButton: HTMLButtonElement,
    deleteButton: HTMLButtonElement,
  ): void {
    likeButton.classList.toggle(
      "card__like-button_is-active",
      this.data.isLiked,
    );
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

  public getCardElement(): HTMLElement {
    const cardElement = this.getTemplateElement();
    const cardTitle = cardElement.querySelector<HTMLElement>(".card__title");
    const cardImage =
      cardElement.querySelector<HTMLImageElement>(".card__image");
    const likeButton =
      cardElement.querySelector<HTMLButtonElement>(".card__like-button");
    const deleteButton =
      cardElement.querySelector<HTMLButtonElement>(".card__delete-button");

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
