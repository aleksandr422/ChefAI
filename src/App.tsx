import { useMemo } from "react";
import type { TabId } from "@core/types";
import { useTheme } from "@core/hooks/useTheme";
import { useNavigation } from "@core/hooks/useNavigation";

import { PhoneFrame } from "@/components/PhoneFrame/PhoneFrame";
import { ThemeToggle } from "@/components/ThemeToggle/ThemeToggle";
import { BottomTabBar } from "@/components/BottomTabBar/BottomTabBar";
import { ChatFab } from "@/components/ChatFab/ChatFab";
import { ChatScreen } from "@/components/chat/ChatScreen";
import { Toast } from "@/components/Toast/Toast";

import { HomeScreen } from "@/screens/HomeScreen";
import { ProductsScreen } from "@/screens/ProductsScreen";
import { RecipesScreen } from "@/screens/RecipesScreen";
import { CookingScreen } from "@/screens/CookingScreen";
import { FavoritesScreen } from "@/screens/FavoritesScreen";

const ORDER: TabId[] = ["home", "products", "recipes", "cooking", "favorites"];

export default function App() {
  // Apply dark/light to <body>
  useTheme();

  const { currentTab, chatOpen } = useNavigation();
  const idx = useMemo(() => Math.max(0, ORDER.indexOf(currentTab)), [currentTab]);

  return (
    <PhoneFrame>
      <ThemeToggle />

      <div
        className="screens"
        aria-live="polite"
        style={{ transform: `translateX(${-idx * 100}%)` }}
      >
        <HomeScreen />
        <ProductsScreen />
        <RecipesScreen />
        <CookingScreen />
        <FavoritesScreen />
      </div>

      {(currentTab === "recipes" || currentTab === "cooking") && <ChatFab />}
      <BottomTabBar />
      <Toast />

      {chatOpen && <ChatScreen />}
    </PhoneFrame>
  );
}
