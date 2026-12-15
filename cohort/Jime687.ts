interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const myProfile: CohortMember = {
    name: "Flocky",
    location: "Kenya",
    goals: [
        "Become a professional software engineer",
        "Learn TypeScript and JavaScript",
        "Build useful applications and games"
    ],
    githubUrl: "https://github.com/Jime687"
};

function introduce(member: CohortMember): string {
    return `Hi, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(myProfile));
