import { Popup } from "./Popup.js";
export class PopupWithForm extends Popup {
    constructor(submitCallback, selector) {
        super(selector);
        const form = this.popupElement.querySelector("form");
        if (!form) {
            throw new Error("La ventana emergente no contiene un formulario.");
        }
        const submitButton = form.querySelector(".popup__button");
        if (!submitButton) {
            throw new Error("El formulario no contiene un botón de envío.");
        }
        this.form = form;
        this.submitCallback = submitCallback;
        this.submitButton = submitButton;
        this.originalButtonText = submitButton.textContent ?? "";
    }
    getInputValues() {
        const inputValues = {};
        const inputs = this.form.querySelectorAll("input");
        inputs.forEach((input) => {
            inputValues[input.name] = input.value;
        });
        return inputValues;
    }
    setEventListeners() {
        super.setEventListeners();
        this.form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!this.form.checkValidity()) {
                return;
            }
            void this.submitForm();
        });
    }
    async submitForm() {
        this.submitButton.disabled = true;
        this.submitButton.textContent = "Guardando...";
        try {
            await this.submitCallback(this.getInputValues());
            this.close();
        }
        catch (error) {
            console.error("No se pudo guardar el formulario:", error);
        }
        finally {
            this.submitButton.textContent = this.originalButtonText;
            this.submitButton.disabled = !this.form.checkValidity();
            this.submitButton.classList.toggle("popup__button_disabled", this.submitButton.disabled);
        }
    }
    close() {
        this.form.reset();
        super.close();
    }
}
