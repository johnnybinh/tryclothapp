import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const qanda = [
  {
    question: "is this project real?",
    answer: "No, this is a group project by student, and it's non-commerical",
  },
  {
    question: "Where is the source code",
    answer:
      "Because of some internal reason, source code will be release at later date",
  },
  {
    question: "Will there be any other question",
    answer: "Dunno?",
  },
];

const QandA = () => {
  return (
    <div className="flex flex-col gap-8 h-[30vh] items-center ">
      <h1 className="font-bold text-3xl">Frequently Asked Question</h1>
      <div className="w-1/2">
        <Accordion
          type="single"
          collapsible
          className="w-full "
          defaultValue="item-1"
        >
          {/* <AccordionItem value="item-1">
            <AccordionTrigger className="text-2xl font-semibold">
              Product Information
            </AccordionTrigger>
            <AccordionContent className="flex flex-col gap-4 text-balance">
              <p>
                Our flagship product combines cutting-edge technology with sleek
                design. Built with premium materials, it offers unparalleled
                performance and reliability.
              </p>
            </AccordionContent>
          </AccordionItem> */}
          {qanda.map((q, index) => (
            <AccordionItem key={index} value={`item-${index + 1}`}>
              <AccordionTrigger className="text-3xl font-semibold">
                {q.question}
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance text-2xl">
                <p>{q.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default QandA;
