// Small bridge between the scroll engine and the chatbot, so a link inside a
// chat answer can hop to a section, open a project panel or copy the email.
export const site = {
  hop: (_id: string, _after?: () => void) => {},
  openProject: (_k: number) => {},
  copyEmail: () => {},
  openChat: (_open: boolean) => {},
  hideTease: () => {},
  isChatOpen: () => false,
  reducedMotion: () => false,
}
