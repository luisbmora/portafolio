import { profile } from '../data/portfolio'

// Link de WhatsApp con mensaje prellenado (abre la app en celular o WhatsApp Web en escritorio).
export const whatsappUrl = () =>
  `https://wa.me/${profile.whatsapp.number}?text=${encodeURIComponent(profile.whatsapp.message)}`
