import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { Contact } from "../types/contact";

interface ContactContextType {
  contacts: Contact[];

  addContact: (contact: Contact) => void;

  deleteContact: (id: string) => void;
}

const ContactContext =
  createContext<ContactContextType | undefined>(
    undefined
  );

export const ContactProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [contacts, setContacts] =
    useState<Contact[]>([]);

  useEffect(() => {
    const storedContacts =
      localStorage.getItem("contacts");

    if (storedContacts) {
      setContacts(
        JSON.parse(storedContacts)
      );
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "contacts",
      JSON.stringify(contacts)
    );
  }, [contacts]);

  const addContact = (
    contact: Contact
  ) => {
    setContacts((prev) => [
      ...prev,
      contact,
    ]);
  };

  const deleteContact = (
    id: string
  ) => {
    setContacts((prev) =>
      prev.filter(
        (contact) =>
          contact.id !== id
      )
    );
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        addContact,
        deleteContact,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};

export const useContacts = () => {
  const context =
    useContext(ContactContext);

  if (!context) {
    throw new Error(
      "useContacts must be used within ContactProvider"
    );
  }

  return context;
};