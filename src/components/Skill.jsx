import React from "react";
import { skillText } from "../data/datas";

const Skill = () => {
  return (
    <section id="skill">
      <div className="skill_inner">
        <div className="skill_title">My Climb</div>
        <div className="skill_desc">
          {skillText.map((skill, key) => (
            <div key={key}>
              <span>{key + 1}</span>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skill;
