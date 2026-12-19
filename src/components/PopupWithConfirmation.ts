import { Popup } from "./Popup.js";

export type ConfirmationHandler = () => Promise<boolean>;

export class PopupWithConfirmation extends Popup {
  private readonly submitButton: HTMLButtonElement;
  private submitHandler: ConfirmationHandler = async () => false;

  constructor(selector: string) {
    super(selector);

    const submitButton =
      this.popupElement.querySelector<HTMLButtonElement>(".popup__button");

    if (!submitButton) {
      throw new Error("La ventana de confirmación no contiene un botón.");
    }

    this.submitButton = submitButton;
  }

  public setSubmitHandler(handler: ConfirmationHandler): void {
    this.submitHandler = handler;
  }

  public override setEventListeners(): void {
    super.setEventListeners();
    this.submitButton.addEventListener("click", () => {
      void this.confirmAction();
    });
  }

  private async confirmAction(): Promise<void> {
    this.submitButton.disabled = true;

    try {
      const isConfirmed = await this.submitHandler();
      if (isConfirmed) {
        this.close();
      }
    } catch (error) {
      console.error("No se pudo eliminar la tarjeta:", error);
    } finally {
      this.submitButton.disabled = false;
    }
  }
}
