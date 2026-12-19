import { Api } from "./components/Api.js";
import { Card } from "./components/Card.js";
import { FormValidator } from "./components/FormValidator.js";
import { PopupWithConfirmation } from "./components/PopupWithConfirmation.js";
import { PopupWithForm } from "./components/PopupWithForm.js";
import { PopupWithImage } from "./components/PopupWithImage.js";
import { Section } from "./components/Section.js";
import { UserInfo } from "./components/UserInfo.js";
import { defaultFormConfig } from "./utils/constants.js";
import type { CardData, FormValues } from "./types.js";

const api = new Api({
  baseUrl: "https://around-api.es.tripleten-services.com/v1",
  headers: {
    authorization: "41543d74-a850-4de3-b48a-7b2fab1c64fc",
    "Content-Type": "application/json",
  },
});

const userInfo = new UserInfo({
  nameSelector: ".profile__title",
  descriptionSelector: ".profile__description",
  avatarSelector: ".profile__image",
});

async function initializePage(): Promise<void> {
  try {
    const [userData, initialCards] = await Promise.all([
      api.getUserInfo(),
      api.getInitialCards(),
    ]);
    userInfo.setUserInfo(userData);

    const imagePopup = new PopupWithImage("#image-popup");
    const confirmationPopup = new PopupWithConfirmation(
      "#delete-confirmation-popup",
    );

    const createCard = (cardData: CardData): HTMLElement =>
      new Card(
        cardData,
        "#card__template",
        (selectedCard) => imagePopup.open(selectedCard),
        (selectedCard) =>
          api.changeLikeStatus(selectedCard._id, !selectedCard.isLiked),
        (selectedCard, removeCard) => {
          confirmationPopup.setSubmitHandler(async () => {
            try {
              await api.deleteCard(selectedCard._id);
              removeCard();
              return true;
            } catch (error) {
              console.error("No se pudo eliminar la tarjeta:", error);
              return false;
            }
          });
          confirmationPopup.open();
        },
        userData._id,
      ).getCardElement();

    const cardSection = new Section<CardData>(
      {
        items: initialCards,
        renderer: createCard,
      },
      ".cards__list",
    );

    const editProfileForm =
      document.querySelector<HTMLFormElement>("#edit-profile-form");
    const addCardForm = document.querySelector<HTMLFormElement>("#new-card-form");
    const avatarForm = document.querySelector<HTMLFormElement>("#avatar-form");
    const editProfileButton = document.querySelector<HTMLButtonElement>(
      ".profile__edit-button",
    );
    const addCardButton = document.querySelector<HTMLButtonElement>(
      ".profile__add-button",
    );
    const avatarEditButton = document.querySelector<HTMLButtonElement>(
      ".profile__avatar-edit-button",
    );
    const profileNameInput = document.querySelector<HTMLInputElement>(
      ".popup__input_type_name",
    );
    const profileAboutInput = document.querySelector<HTMLInputElement>(
      ".popup__input_type_about",
    );
    const avatarInput = document.querySelector<HTMLInputElement>(
      ".popup__input_type_avatar",
    );

    if (
      !editProfileForm ||
      !addCardForm ||
      !avatarForm ||
      !editProfileButton ||
      !addCardButton ||
      !avatarEditButton ||
      !profileNameInput ||
      !profileAboutInput ||
      !avatarInput
    ) {
      throw new Error("No se encontraron los elementos necesarios de la página.");
    }

    const editProfileValidator = new FormValidator(
      defaultFormConfig,
      editProfileForm,
    );
    const addCardValidator = new FormValidator(defaultFormConfig, addCardForm);
    const avatarValidator = new FormValidator(defaultFormConfig, avatarForm);

    const editProfilePopup = new PopupWithForm(
      async (values: FormValues) => {
        const updatedUser = await api.updateUserInfo({
          name: values.name,
          about: values.about,
        });
        userInfo.setUserInfo(updatedUser);
      },
      "#edit-popup",
    );
    const addCardPopup = new PopupWithForm(
      async (values: FormValues) => {
        const cardData = await api.addCard({
          name: values["place-name"],
          link: values.link,
        });
        cardSection.addItem(createCard(cardData));
      },
      "#new-card-popup",
    );
    const avatarPopup = new PopupWithForm(
      async (values: FormValues) => {
        const updatedUser = await api.updateAvatar({
          avatar: values.avatar,
        });
        userInfo.setUserInfo(updatedUser);
      },
      "#avatar-popup",
    );

    editProfileValidator.enableValidation();
    addCardValidator.enableValidation();
    avatarValidator.enableValidation();
    editProfilePopup.setEventListeners();
    addCardPopup.setEventListeners();
    avatarPopup.setEventListeners();
    imagePopup.setEventListeners();
    confirmationPopup.setEventListeners();
    cardSection.renderItems();

    editProfileButton.addEventListener("click", () => {
      const currentUserInfo = userInfo.getUserInfo();
      profileNameInput.value = currentUserInfo.name;
      profileAboutInput.value = currentUserInfo.about;
      editProfileValidator.resetValidation();
      editProfilePopup.open();
    });

    addCardButton.addEventListener("click", () => {
      addCardValidator.resetValidation();
      addCardPopup.open();
    });

    avatarEditButton.addEventListener("click", () => {
      avatarInput.value = "";
      avatarValidator.resetValidation();
      avatarPopup.open();
    });
  } catch (error) {
    console.error("Fallo al cargar la aplicación:", error);
  }
}

void initializePage();
