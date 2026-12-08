// Block types: p, h2, fact ("Established practice"), view ("My view"), list.
// `exploring` = the closing "What I'm still exploring" box.

export default {
    blocks: [
        {
            type: "p",
            text: "A finished dashboard feels like the end of a project. The data is clean, the visuals are polished and the numbers finally agree. But a dashboard can only show where a problem is. It cannot explain why the problem exists, and it cannot decide who will act on it.",
        },
        {
            type: "view",
            text: "The value of reporting is decided after someone reads it: in the decision that follows, the person who owns it, and the follow-up that checks whether it worked. A dashboard that nobody acts on is decoration, however well designed it is.",
        },
        {
            type: "h2",
            text: "Designing for the moment of decision",
        },
        {
            type: "p",
            text: "When I design a report now, I try to start from the meeting where it will be used rather than from the data that is available. Who is in the room? What can they actually change? What would make them act today instead of next month?",
        },
        {
            type: "list",
            items: [
                "Every KPI needs a target, so 'good' and 'bad' are not a matter of opinion.",
                "Every KPI needs an owner, so a red number has someone who responds to it.",
                "Fewer metrics, chosen well, beat a wall of charts that nobody reads to the end.",
                "The report should show what changed since last time, because change is what prompts action.",
            ],
        },
        {
            type: "p",
            text: "In my KPI reporting project, this is why every KPI card shows its target, a green, amber or red status and the change since the previous month, and why overdue corrective actions are visible daily rather than at a monthly review.",
        },
        {
            type: "fact",
            text: "Continuous-improvement cycles such as PDCA (Plan, Do, Check, Act) treat measurement as one step in a loop. 'Check' is always followed by 'Act'.",
        },
        {
            type: "p",
            text: "A good dashboard is the 'Check'. The analyst's job is to make the 'Act' as easy and as obvious as possible.",
        },
    ],
    exploring: [
        "How to measure whether a report actually changes decisions, not just whether it gets opened.",
        "Where the line sits between a useful alert and alert fatigue.",
    ],
};
