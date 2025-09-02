import React from "react";

// cac component luon luon co props la children
const Section = ({ children, titleSection }) => {
  return (
    <div className="mt-12 ">
      <h3 className="mb-12 text-2xl sm:text-5xl lg:text-7xl font-bold text-center">
        {titleSection}
      </h3>
      {children}
    </div>
  );
};

export default Section;
