export const episodes = [
  {
    id: 'ep1',
    title: 'The Future of AI in Creative Fields',
    date: '2024-05-10',
    duration: '28:45',
    status: 'PROCESSED',
  },
  {
    id: 'ep2',
    title: 'Advanced Podcasting Techniques',
    date: '2024-05-15',
    duration: '35:12',
    status: 'PROCESSING',
  },
  {
    id: 'ep3',
    title: 'Building a Brand on Social Media',
    date: '2024-05-01',
    duration: '42:30',
    status: 'PROCESSED',
  },
  {
    id: 'ep4',
    title: 'Monetization Strategies for Creators',
    date: '2024-04-22',
    duration: '55:02',
    status: 'ERROR',
  },
  {
    id: 'ep5',
    title: 'The Art of Storytelling',
    date: '2024-04-15',
    duration: '31:19',
    status: 'PROCESSED',
  },
];

export const transcriptText = `(00:00) Welcome to the show. Today, we're diving deep into the future of artificial intelligence, specifically in creative fields. It's a topic that's both exciting and, for some, a little unnerving.
(00:15) Absolutely. I think the key is to see AI not as a replacement for human creativity, but as a powerful new tool in the creator's toolkit. It can handle the tedious parts, freeing us up to focus on the big ideas.
(00:32) That's a great point. For example, in filmmaking, AI can assist with color grading, sound mixing, or even generating rough cuts. But it's the director's vision that guides the process. The AI is an assistant, a very capable one, but still an assistant.
(01:05) I recently read about an AI that can generate photorealistic faces of people who don't exist. The implications for character design in games and animation are massive. You could generate thousands of unique background characters in minutes.
(01:28) Right, and think about music. AI can compose background scores, suggest chord progressions, or even create entirely new instruments. It opens up a whole new world of sonic possibilities for musicians to explore.
(01:55) But what about the fear factor? The idea that AI could eventually write a novel or paint a masterpiece that's indistinguishable from a human's. Do we lose something special if art is no longer exclusively a human endeavor?
(02:18) I think that's a valid concern. But art has always evolved with technology. The camera changed painting, the synthesizer changed music. AI is just the next step. The art isn't in the tool, but in how you use it. The human element of experience, emotion, and intent will always be the secret sauce.
(02:45) So the future is collaborative? Humans and AI working together to create things we can't even imagine yet. That's a much more optimistic way to look at it. Let's explore that...`;

export const suggestedClips = [
  {
    startTime: 15,
    endTime: 45,
    reason: "Explains the core concept of AI as a tool, which is a key takeaway.",
  },
  {
    startTime: 65,
    endTime: 90,
    reason: "Provides a concrete and fascinating example of AI in character design.",
  },
  {
    startTime: 138,
    endTime: 170,
    reason: "Directly addresses the common fear about AI in art and offers a strong counter-argument.",
  },
];

export const marketingCopy = {
  showNotes: `In this episode, we explore the evolving role of AI in creative industries. We discuss how AI can act as a powerful assistant for filmmakers, artists, and musicians, rather than a replacement for human creativity. We touch on specific examples like AI-generated characters and music, and debate the future of art in a world of human-AI collaboration. Key takeaway: Technology changes, but the human element of intent and emotion remains irreplaceable.`,
  blogPostIdeas: [
    "AI as a Tool: How Artificial Intelligence is Revolutionizing the Creative Process",
    "Beyond the Hype: Practical Applications of AI for Modern Podcasters",
    "Human vs. Machine: Why Your Creativity is Still Your Most Valuable Asset",
  ],
  socialMediaPosts: [
    "Is AI coming for your creative job? We tackle the big questions about the future of art and technology in our latest episode. Hint: It's not what you think. #AI #Creativity #FutureOfWork",
    "From AI-generated characters to machine-composed music, the creator's toolkit is expanding. Discover how you can leverage AI to enhance your work. Listen now! #Podcast #AIinArt",
    "Human creativity + AI-powered tools = the future of content creation. We dive deep into this exciting collaboration. Link in bio! #Podcasting #Tech #Innovation",
  ],
};
`;
  </change>
  <change>
    <file>tailwind.config.ts</file>
    <description>Configures Tailwind CSS with custom fonts 'Space Grotesk' for headlines and 'Inter' for body text, and extends theme with custom colors.</description>
    <content><![CDATA[import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        headline: ['"Space Grotesk"', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
