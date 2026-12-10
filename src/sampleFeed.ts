import { feedCards } from "./feedModel";

export const sampleFeed = feedCards(
  [
    {
      id: 1,
      title: "Welcome to the alumni network",
      excerpt:
        "Reconnect with former classmates and find out what your school set is working on.",
      cover_image: null,
    },
  ],
  [
    {
      id: 1,
      title: "Books for the school library",
      purpose:
        "Help the volunteer team sort and donate books for the reading room.",
      purpose_type: "CAMPAIGN",
      cover_image: null,
    },
  ],
  [
    {
      id: 1,
      title: "Alumni coding meetup",
      body: "Bring a small project to share at a Saturday workshop run by volunteer alumni in Kampala.",
      kind: "EVENT",
      cover: null,
    },
    {
      id: 2,
      title: "Mentor a student",
      body: "Volunteer for a short online session about software development and university life.",
      kind: "OPPORTUNITY",
      cover: null,
    },
  ],
);
