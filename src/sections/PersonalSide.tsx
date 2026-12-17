import { memo, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionTitle } from "../components/SectionTitle";

/**
 * Drop your exported photos/videos into: public/personal/
 * Edit title/text below as you like — categories drive the filter tabs.
 */
type Photo = {
  src: string;
  type?: "video";
  alt: string;
  category: "AIESEC" | "Hackathons" | "Life";
  title: string;
  text: string;
};

const photos: Photo[] = [
  {
    src: "/personal/aiesec-1.mp4",
    type: "video",
    alt: "AIESEC trip recap",
    category: "AIESEC",
    title: "A Journey to Remember",
    text: "A recap of my AIESEC journey unforgettable moments, new friendships, and experiences that took me beyond my comfort zone.",
  },
  {
    src: "/personal/aiesec-2.jpg",
    alt: "At the Pyramids of Giza",
    category: "AIESEC",
    title: "Standing Before the Pyramids",
    text: "One of the most iconic moments of the trip discovering the Pyramids of Giza and experiencing Egypt beyond the screen.",
  },
  {
    src: "/personal/aiesec-3.jpg",
    alt: "Cruise on the Nile",
    category: "AIESEC",
    title: "A Night on the Nile",
    text: "Cruising along the Nile, surrounded by new people, new stories, and a completely different atmosphere.",
  },
  {
    src: "/personal/aiesec-5.jpg",
    alt: "Sunset with the Pyramids",
    category: "AIESEC",
    title: "Sunset Over the Pyramids",
    text: "A quiet moment watching the sunset with the Pyramids in the background one of those views that stays with you.",
  },
  
  {
    src: "/personal/aiesec-4.jpg",
    alt: "AIESEC trip memories",
    category: "AIESEC",
    title: "The Memories We Made",
    text: "Looking back on the people, places, and moments that made this AIESEC experience truly special.",
  },
  
  {
    src: "/personal/ia-night1.jpg",
    alt: "IA Night hackathon",
    category: "Hackathons",
    title: "IA Night Challenge",
    text: "Fast, focused problem solving under pressure.",
  },
  {
    src: "/personal/info-night1.jpg",
    alt: "At Info Night",
    category: "Hackathons",
    title: "Info Night",
    text: "A memorable moment at Info Night connecting with the community and sharing the excitement around technology.",
  },
  {
    src: "/personal/info-night2.jpg",
    alt: "With my friend at Info Night",
    category: "Hackathons",
    title: "Building Memories Together",
    text: "Sharing the Info Night experience with a friend good conversations, new ideas, and a great night together.",
  },
  {
    src: "/personal/life-1.mp4",
    type: "video",
    alt: "Moments with friends",
    category: "Life",
    title: "Good Times, Good People",
    text: "A little collection of moments with friends laughter, spontaneous memories, and the people who make life more fun.",
  },
  {
    src: "/personal/life-2.jpg",
    alt: "With friends",
    category: "Life",
    title: "The People Around Me",
    text: "Some of my favorite moments are simply the ones spent with good friends.",
  },
  {
    src: "/personal/life-3.jpg",
    alt: "Graduation day with friends",
    category: "Life",
    title: "A New Chapter",
    text: "Graduation day celebrating the end of one chapter and the beginning of everything that comes next, surrounded by friends.",
  },
  {
  src: "/personal/nuit_team.jpg",
  alt: "With the Ragnarok team at Nuit de l'Info",
  category: "Hackathons",
  title: "Nuit de l'Info Team Ragnarok",
  text: "An unforgettable competition organized by ISITCOM, taking on the Nuit de l'Info challenge with Team Ragnarok. Collaborating, sharing ideas, and pushing our creativity as a team.",
  },
  {
  src: "/personal/nuit_2026.jpg",
  alt: "My development setup during Nuit de l'Info",
  category: "Hackathons",
  title: "Coding Under Pressure",
  text: "My workspace during Nuit de l'Info, where I contributed as a Web Developer for Team Ragnarok  turning ideas into features and building our solution under competition pressure.",
  }
,
  {
    src: "/personal/isitaiclub.jpeg",
    alt: "ISITAI Club team",
    category: "Life",
    title: "The ISITAI Team",
    text: "Proud to be part of the ISITAI Club family at ISITCOM working together, sharing ideas, and creating memorable experiences as a team.",
  },
  {
    src: "/personal/isitai.jpeg",
    alt: "My involvement in ISITAI Club",
    category: "Life",
    title: "Beyond the Classroom",
    text: "My journey with ISITAI Club as an Event Manager taking initiative, organizing activities, collaborating with others, and contributing to student life.",
  },
];

const filters = ["All", "AIESEC", "Hackathons", "Life"] as const;
type Filter = (typeof filters)[number];

function PhotoTile({ photo }: { photo: Photo }) {
  const isVideo = photo.type === "video";

  const media = (extraClass: string) =>
    isVideo ? (
      <video
        src={photo.src}
        autoPlay
        muted
        loop
        playsInline
        aria-label={photo.alt}
        className={extraClass}
      />
    ) : (
      <img
        src={photo.src}
        alt={photo.alt}
        className={extraClass}
        onError={(event) => {
          event.currentTarget.style.opacity = "0";
        }}
      />
    );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group relative z-0 aspect-[4/3] w-full hover:z-40"
    >
      {/* default cropped preview — fills the grid cell */}
      <div className="absolute inset-0 overflow-hidden rounded-lg border border-border/60 bg-surface transition-opacity duration-200 group-hover:opacity-0">
        {media("absolute inset-0 h-full w-full object-cover")}
        <span className="pointer-events-none absolute left-2 top-2 h-4 w-4 border-l-2 border-t-2 border-cyan/60" />
        <span className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-cyan/60" />
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background/95 via-background/25 to-transparent p-3">
          <h3 className="text-sm font-semibold text-foreground">{photo.title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{photo.text}</p>
        </div>
      </div>

      {/* true-dimension popout card — revealed on hover */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 scale-90 opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100">
        <div className="overflow-hidden rounded-lg border border-cyan/60 bg-background shadow-[0_25px_70px_-18px_rgba(0,0,0,0.75)]">
          {media("block max-h-[55vh] max-w-[80vw] object-contain sm:max-h-[380px] sm:max-w-[380px]")}
          <div className="bg-background/95 px-4 py-3">
            <h3 className="text-sm font-semibold text-foreground">{photo.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{photo.text}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PersonalSideImpl() {
  const [filter, setFilter] = useState<Filter>("All");

  const visible = useMemo(
    () => (filter === "All" ? photos : photos.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="personal" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          eyebrow="Beyond Technology"
          title="The human behind the code"
          description="I believe continuous learning, curiosity, and collaboration are essential for creating meaningful technology solutions."
        />

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors " +
                  (active
                    ? "border-cyan/60 bg-cyan/15 text-cyan"
                    : "border-border bg-surface text-muted-foreground hover:text-foreground")
                }
              >
                {f}
              </button>
            );
          })}
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((photo) => (
            <PhotoTile key={photo.src} photo={photo} />
          ))}
        </div>
      </div>
    </section>
  );
}

export const PersonalSide = memo(PersonalSideImpl);