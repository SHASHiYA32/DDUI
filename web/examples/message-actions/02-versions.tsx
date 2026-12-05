// title: Switch between answers
// description: Keep each regenerated reply and let the reader compare them.
"use client";
import * as React from "react";
import { ChatMessage } from "@/components/ui/chat";
import { MessageActions } from "@/components/ui/message-actions";

export default function Example() {
  const [answers, setAnswers] = React.useState(["Try a shorter title.", "Lead with the benefit in your title."]);
  const [index, setIndex] = React.useState(0);
  return (
    <div className="w-full">
      <ChatMessage from="assistant" footer={
        <MessageActions copyText={answers[index]} versions={{ index, count: answers.length, onChange: setIndex }}
          onRegenerate={() => { setAnswers([...answers, `Another idea, number ${answers.length + 1}.`]); setIndex(answers.length); }} />
      }>{answers[index]}</ChatMessage>
    </div>
  );
}
