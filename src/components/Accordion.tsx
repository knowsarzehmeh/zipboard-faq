import { useState } from "react";
import { DATA, type Question } from "../data";
import CollapseIcon from "../assets/collapse.svg?react";
import ExpandIcon from "../assets/expand.svg?react";

const AccordionItem = (item: Question & { index: number }) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div
      role="button"
      onClick={() => setOpen(!open)}
      className="border-t last:border-b border-light-grey dark:border-white cursor-pointer"
    >
      <div className="flex items-center justify-between py-[23px] px-2">
        <p className="font-sans font-bold md:text-3xl text-2xl leading-7 tracking-tight md:leading-normal text-black dark:text-white">
          {"Q" + item.index + ".  " + item.question}
        </p>
        <button type="button" onClick={() => setOpen(!open)}>
          {/* <img
            src={!open ? "/assets/collapse.svg" : "/assets/expand.svg"}
            alt={!open ? "collapse" : "expand"}
            className="w-6 h-6"
          /> */}
          {!open ? (
            <CollapseIcon className="w-6 h-6 text-black dark:text-white" />
          ) : (
            <ExpandIcon className="w-6 h-6 text-black dark:text-white" />
          )}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-2 text-left md:text-2xl text-base font-light text-black dark:text-white">
          {item.answer}
        </div>
      </div>
    </div>
  );
};

const Accordion = () => {
  return (
    <div className="mt-[49px] md:mt-[126px] max-w-[1104px] mx-auto">
      {DATA.map((item: Question, index: number) => (
        <AccordionItem {...item} index={index + 1} key={index} />
      ))}
    </div>
  );
};

export default Accordion;
