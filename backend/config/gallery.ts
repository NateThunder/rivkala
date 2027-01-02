export type GalleryItem = {
  slot: number;
  caption: string;
  image: string;
  videoId?: string;
};

function frame(slot: number, caption: string, videoId?: string): GalleryItem {
  return { slot, caption, image: `/Gallery/frame-${slot}.webp`, videoId };
}

export const galleryDefaults = [
  frame(1, "Rivkala by Sarah Bray"),
  frame(2, "Vultures — music video", "TnpmmD1SJCY"),
  frame(3, "All I Should Expect — music video", "cVnYnMeSUhw"),
  frame(4, "Martini"),
  frame(5, "Chess — music video", "LK7PeIOZiVY"),
  frame(6, "Chess — live at Youth Music", "-_j_ZtLZ1os"),
  frame(7, "NOTION shoot"),
  frame(8, "Tie skirt on the street"),
  frame(9, "ITV Tyne Tees interview", "p4Fz6mK8wrA"),
  frame(10, "BBC Look North — interview and performance", "IlcXrbewe94"),
  frame(11, "MOBO"),
  frame(12, "Youth Music Awards — acceptance speech", "SPxq-T3eFqY"),
  frame(13, "BBC Proms"),
  frame(14, "EP launch"),
  frame(15, "Youth Music interview", "O-107NAtJOs"),
  frame(16, "Performing at the Youth Music Awards"),
  frame(17, "Youth Music Awards — acceptance speech"),
  frame(18, "Clown"),
  frame(19, "The band at the EP launch"),
  frame(20, "Summer Studios"),
];
