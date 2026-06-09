const fs = require('fs');
const path = require('path');

const talks = [
    {
        id: 1,
        title: "WebAssembly: The Future of Performance on the Web",
        speakers: ["Dr. Sarah Chen"],
        categories: ["WASM", "Performance", "Web"],
        startTime: "10:00 AM",
        endTime: "11:00 AM",
        description: "Explore how WebAssembly is revolutionizing web development by bringing near-native performance to the browser for heavy workloads like video editing and gaming."
    },
    {
        id: 2,
        title: "Scaling Distributed Databases for Global Traffic",
        speakers: ["Marcus Thorne", "Elena Rodriguez"],
        categories: ["Databases", "Cloud", "Backend"],
        startTime: "11:10 AM",
        endTime: "12:10 PM",
        description: "A deep dive into consistency models, partitioning strategies, and latency optimization for multi-region database deployments."
    },
    {
        id: 3,
        title: "AI-Powered DevTools: Boosting Productivity with LLMs",
        speakers: ["Alex Rivera"],
        categories: ["AI", "DevTools", "Productivity"],
        startTime: "12:20 PM",
        endTime: "1:20 PM",
        description: "Learn how modern AI models are being integrated directly into IDEs and CLI tools to automate boilerplate, suggest refactors, and explain complex codebases."
    },
    {
        id: 4,
        title: "GraphQL Best Practices: Beyond the Basics",
        speakers: ["Jordan Lee"],
        categories: ["GraphQL", "API", "Frontend"],
        startTime: "2:20 PM",
        endTime: "3:20 PM",
        description: "Avoiding N+1 problems, designing clean schemas, and implementing efficient caching strategies in production GraphQL environments."
    },
    {
        id: 5,
        title: "Cybersecurity for the Modern Frontend",
        speakers: ["Aisha Khan", "Tom Baker"],
        categories: ["Security", "Frontend", "Privacy"],
        startTime: "3:30 PM",
        endTime: "4:30 PM",
        description: "Identifying and mitigating common vulnerabilities like XSS, CSRF, and supply chain attacks in modern JavaScript applications."
    },
    {
        id: 6,
        title: "Rust for System Tools: Safety without Compromise",
        speakers: ["Lars Svensson"],
        categories: ["Rust", "Systems", "CLI"],
        startTime: "4:40 PM",
        endTime: "5:40 PM",
        description: "Why Rust is becoming the language of choice for building high-performance, memory-safe CLI tools and system utilities."
    }
];

const templatePath = path.join(__dirname, 'template.html');
const outputPath = path.join(__dirname, 'index.html');

try {
    const template = fs.readFileSync(templatePath, 'utf8');
    const finalHtml = template.replace('{{TALKS_JSON}}', JSON.stringify(talks));
    fs.writeFileSync(outputPath, finalHtml);
    console.log('Successfully generated index.html!');
} catch (err) {
    console.error('Error generating index.html:', err);
}
