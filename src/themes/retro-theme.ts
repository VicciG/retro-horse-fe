export enum RetroTheme {
  Christmas = "christmas",
  Autotrader = "autotrader",
}

export interface RetroThemeSectionStyles {
  sectionBackground: string;
  sectionBorder: string;
  ticketColours: string[];
  ticketBorder: string;
  ticketBorderRadius: string;
  textColour: string;
}

export interface RetroThemeStyles {
  section: RetroThemeSectionStyles;
  interactiveSection: RetroThemeSectionStyles;
}

const christmasSection: RetroThemeSectionStyles = {
  sectionBackground: "#008000",
  sectionBorder: "#006400",
  ticketColours: ["#ADD8E6", "#FF0000", "#FFD700"],
  ticketBorder: "#006400",
  ticketBorderRadius: "50%",
  textColour: "#000000",
};

const christmasInteractiveSection: RetroThemeSectionStyles = {
  sectionBackground: "#FF0000",
  sectionBorder: "#8B0000",
  ticketColours: ["#FFD700"],
  ticketBorder: "#B8860B",
  ticketBorderRadius: "0",
  textColour: "#000000",
};

const autotraderSection: RetroThemeSectionStyles = {
  sectionBackground: "#003B5C",
  sectionBorder: "#00263D",
  ticketColours: ["#E30613"],
  ticketBorder: "#A0000D",
  ticketBorderRadius: "0",
  textColour: "#FFFFFF",
};

const autotraderInteractiveSection: RetroThemeSectionStyles = {
  sectionBackground: "#E30613",
  sectionBorder: "#A0000D",
  ticketColours: ["#003B5C"],
  ticketBorder: "#00263D",
  ticketBorderRadius: "0",
  textColour: "#FFFFFF",
};

const retroThemeStyles: Record<RetroTheme, RetroThemeStyles> = {
  [RetroTheme.Christmas]: {
    section: christmasSection,
    interactiveSection: christmasInteractiveSection,
  },
  [RetroTheme.Autotrader]: {
    section: autotraderSection,
    interactiveSection: autotraderInteractiveSection,
  },
};

const getRetroThemeStyles = (theme: RetroTheme): RetroThemeStyles =>
  retroThemeStyles[theme];

export { getRetroThemeStyles };
