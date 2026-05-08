import { useAppStore } from "../store/useAppStore";
import type { TabId } from "../types";

export function useNavigation() {
  const currentTab = useAppStore((s) => s.currentTab);
  const goTo = useAppStore((s) => s.goTo);
  const chatOpen = useAppStore((s) => s.chatOpen);
  const openChat = useAppStore((s) => s.openChat);
  const closeChat = useAppStore((s) => s.closeChat);
  return { currentTab, goTo: (t: TabId) => goTo(t), chatOpen, openChat, closeChat };
}
