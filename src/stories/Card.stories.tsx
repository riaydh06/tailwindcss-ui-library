// src/stories/Card.stories.tsx

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../components/Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  argTypes: {
    title: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Card Title",
    children: "This is a sample card content.",
  },
};

export const LongContent: Story = {
  args: {
    title: "Long Content Card",
    children: (
      <>
        <p>This is a card with longer content.</p>
        <p>It demonstrates how the card handles multiple paragraphs.</p>
      </>
    ),
  },
};
