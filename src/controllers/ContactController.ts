import { ContactList } from "../models/ContactList";
import { ContactView } from "../views/ContactView";

export class ContactController {
  constructor(private model: ContactList, private view: ContactView) {}

  public add(nombre: string, email: string, telefono: string): void {
    const added = this.model.addContact(nombre, email, telefono);
    this.view.displayMessage(`Contacto agregado: ${added.nombre} (ID: ${added.id})`);
  }

  public remove(id: string): void {
    const success = this.model.deleteContact(id);
    if (success) {
      this.view.displayMessage(`Contacto con ID ${id} eliminado correctamente.`);
    } else {
      this.view.displayMessage(`No se encontró contacto con ID ${id}.`);
    }
  }

  public showContacts(): void {
    const contacts = this.model.getContacts();
    this.view.displayContacts(contacts);
  }
}
