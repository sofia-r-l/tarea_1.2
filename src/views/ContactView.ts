import { Contact } from "../models/Contact";

export class ContactView {
  public displayContacts(contacts: Contact[]): void {
    console.log("\n=== Lista de Contactos ===");
    if (!contacts || contacts.length === 0) {
      console.log("La lista de contactos está vacía.");
      return;
    }
    contacts.forEach((c, i) => {
      console.log(`\nContacto #${i + 1}`);
      console.log(`ID: ${c.id}`);
      console.log(`Nombre: ${c.nombre}`);
      console.log(`Email: ${c.email}`);
      console.log(`Teléfono: ${c.telefono}`);
    });
    console.log("\n==========================\n");
  }

  public displayMessage(message: string): void {
    console.log(message);
  }
}
