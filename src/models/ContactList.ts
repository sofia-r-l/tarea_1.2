import { Contact } from "./Contact";

export class ContactList {
  private contacts: Contact[] = [];

  // Devuelve copia para evitar manipulación directa
  public getContacts(): Contact[] {
    return [...this.contacts];
  }

  // Genera ID simple y único basado en timestamp + random
  private generateId(): string {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  public addContact(nombre: string, email: string, telefono: string): Contact {
    const newContact: Contact = {
      id: this.generateId(),
      nombre,
      email,
      telefono
    };
    this.contacts.push(newContact);
    return newContact;
  }

  public deleteContact(id: string): boolean {
    const index = this.contacts.findIndex(c => c.id === id);
    if (index === -1) return false;
    this.contacts.splice(index, 1);
    return true;
  }
}
