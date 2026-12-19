import { Popup } from "./Popup.js";
import type { FormValues } from "../types.js";

export type FormSubmitCallback = (values: FormValues) => void | Promise<void>;

export class PopupWithForm extends Popup {
  private readonly form: HTMLFormElement;
  private readonly submitCallback: FormSubmitCallback;
  private readonly submitButton: HTMLButtonElement;
  private readonly originalButtonText: string;

  constructor(submitCallback: FormSubmitCallback, selector: string) {
    super(selector);

    const form = this.popupElement.querySelector<HTMLFormElement>("form");

    if (!form) {
      throw new Error("La ventana emergente no contiene un formulario.");
    }

    const submitButton =
      form.querySelector<HTMLButtonElement>(".popup__button");
    if (!submitButton) {
      throw new Error("El formulario no contiene un botón de envío.");
    }

    this.form = form;
    this.submitCallback = submitCallback;
    this.submitButton = submitButton;
    this.originalButtonText = submitButton.textContent ?? "";
  }

  private getInputValues(): FormValues {
    const inputValues: FormValues = {};
    const inputs = this.form.querySelectorAll<HTMLInputElement>("input");

    inputs.forEach((input) => {
      inputValues[input.name] = input.value;
    });

    return inputValues;
  }

  public override setEventListeners(): void {
    super.setEventListeners();
    this.form.addEventListener("submit", (event: SubmitEvent) => {
      event.preventDefault();

      if (!this.form.checkValidity()) {
        return;
      }

      void this.submitForm();
    });
  }

  private async submitForm(): Promise<void> {
    this.submitButton.disabled = true;
    this.submitButton.textContent = "Guardando...";

    try {
      await this.submitCallback(this.getInputValues());
      this.close();
    } catch (error) {
      console.error("No se pudo guardar el formulario:", error);
    } finally {
      this.submitButton.textContent = this.originalButtonText;
      this.submitButton.disabled = !this.form.checkValidity();
      this.submitButton.classList.toggle(
        "popup__button_disabled",
        this.submitButton.disabled,
      );
    }
  }

  public override close(): void {
    this.form.reset();
    super.close();
  }
}
