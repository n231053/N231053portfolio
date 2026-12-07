
const tabs = {
    about: {
        title: "Abhinay Teja...",
        des: "I'm a Computer Science student passionate about AI engineering, software development, and building useful things. I love exploring new technologies, solving problems, and turning ideas into real projects."
    },

    skills: {
        title: "MY SKILLS",
        des: "Python, C, C++, Java, HTML, CSS, SQL, Git & GitHub."
    },

    projects: {
        title: "MY PROJECTS",
        des: "AgriVeda, AI Privacy Guard, StudyTracker, DiaPredict AI, and MoodWave. I enjoy building practical projects and experimenting with new ideas."
    },

    hobbies: {
        title: "MY HOBBIES",
        des: "Coding, exploring AI, learning new technologies, solving problems, and experimenting with creative ideas."
    }
};

const bts = document.querySelectorAll(".bt");

const title = document.querySelector(".title");
const des = document.querySelector(".des");

bts.forEach((bt) => {

    bt.addEventListener("click", () => {

        const data = tabs[bt.dataset.tab?.toLowerCase()];
        
        bts.forEach((btn) => {
            btn.classList.remove("active");
        });

        bt.classList.add("active");

        title.textContent = data.title;
        des.textContent = data.des;

    });

});
