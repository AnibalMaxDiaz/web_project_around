import { Popup } from "./Popup.js";
export class PopupWithConfirmation extends Popup {
    constructor(selector) {
        super(selector);
        this.submitHandler = async () => false;
        const submitButton = this.popupElement.querySelector(".popup__button");
        if (!submitButton) {
            throw new Error("La ventana de confirmación no contiene un botón.");
        }
        this.submitButton = submitButton;
    }
    setSubmitHandler(handler) {
        this.submitHandler = handler;
    }
    setEventListeners() {
        super.setEventListeners();
        this.submitButton.addEventListener("click", () => {
            void this.confirmAction();
        });
    }
    async confirmAction() {
        this.submitButton.disabled = true;
        try {
            const isConfirmed = await this.submitHandler();
            if (isConfirmed) {
                this.close();
            }
        }
        catch (error) {
            console.error("No se pudo eliminar la tarjeta:", error);
        }
        finally {
            this.submitButton.disabled = false;
        }
    }
}
