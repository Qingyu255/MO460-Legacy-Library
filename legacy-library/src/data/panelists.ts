import { Panelist } from "@/types/wisdom";

export const panelists: Panelist[] = [
  {
    id: "seferlis",
    name: "Seferlis",
    role: "Technology leader, author, and longtime practitioner in tech",
    bio: "From Army Reserve service to a multi-decade tech career, Seferlis speaks candidly about reinvention, discipline, and confidence under pressure.",
    photoUrl: "https://media.licdn.com/dms/image/v2/D4E03AQFg_V4ddXuO8w/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1732973793054?e=1778716800&v=beta&t=gVHAyQ_7km9dap8Tid9PfvDeEv3jSosTBnYeQ7SRXU8",
  },
  {
    id: "kahn",
    name: "Professor Kahn",
    role: "Economist and active researcher",
    bio: "Professor Kahn reflects on non-linear growth, meaningful work, and the structural barriers women navigate in early career decisions.",
    photoUrl: "https://questromapps.bu.edu/images/facstaff/KahnShulamit.jpg",
    photoSourceUrl: "https://www.bu.edu/questrom/profiles/shulamit-kahn/",
  },
  {
    id: "susan-ciccone",
    name: "Susan Ciccone",
    role: "Retired research librarian and Evergreen participant since 2016",
    bio: "Susan brings lived wisdom shaped by late starts, perseverance, and a deep commitment to learning, family, and community.",
    photoUrl: "/panelists/placeholder.svg",
  },
  {
    id: "david-stolow",
    name: "David Stolow",
    role: "Questrom professor with decades across nonprofits and teaching",
    bio: "Stolow emphasizes values-based leadership, relationships, and the role of strong teams in creating meaningful outcomes.",
    photoUrl: "https://questromapps.bu.edu/images/facstaff/StolowDavid.jpg",
    photoSourceUrl: "https://www.bu.edu/questrom/profiles/david-stolow/",
  },
  {
    id: "erin-murdock",
    name: "Erin Murdock",
    role: "Data science and finance professional; marathon team manager",
    bio: "Erin offers practical guidance on burnout, transition, discipline, and building a life that balances work with personal identity.",
    photoUrl: "https://www.bu.edu/cds-faculty/files/2022/08/emurdock.jpeg",
    photoSourceUrl: "https://www.bu.edu/cds-faculty/profile/emurdock/",
  },
];

export const panelistsById = Object.fromEntries(
  panelists.map((panelist) => [panelist.id, panelist]),
);
