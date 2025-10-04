import { ContactList } from "./models/ContactList";
import { ContactView } from "./views/ContactView";
import { ContactController } from "./controllers/ContactController";

function main() {
  const model = new ContactList();
  const view = new ContactView();
  const controller = new ContactController(model, view);

  // 1. Mostrar lista inicial (vacía)
  view.displayMessage("1) Lista inicial:");
  controller.showContacts();

  // 2. Agregar dos contactos
  view.displayMessage("2) Agregando dos contactos...");
  controller.add("Ana Gómez", "ana.gomez@unah.hn", "+504-9955-1111");
  controller.add("Carlos Pérez", "carlos.perez@unah.hn", "+504-3655-2222");

  // 3. Mostrar lista actualizada
  view.displayMessage("3) Lista después de agregar contactos:");
  controller.showContacts();

  // 4. Eliminar uno de los contactos (tomamos el primer ID disponible)
  const contactsAfterAdd = model.getContacts();
  const idToDelete = contactsAfterAdd.length > 0 ? contactsAfterAdd[0].id : "invalid-id";
  view.displayMessage(`4) Eliminando contacto con ID: ${idToDelete}`);
  controller.remove(idToDelete);

  // 5. Intentar eliminar un ID que no existe
  const fakeId = "12345";
  view.displayMessage(`5) Intentando eliminar contacto con ID inexistente: ${fakeId}`);
  controller.remove(fakeId);

  // 6. Mostrar lista final
  view.displayMessage("6) Lista final de contactos:");
  controller.showContacts();
}

main();
