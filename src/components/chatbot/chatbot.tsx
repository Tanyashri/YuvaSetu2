'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, MessageSquare, Send, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { chatAction } from '@/lib/actions';
import { useAuth } from '@/context/auth-provider';
import type { MessageData } from 'genkit';
import ReactMarkdown from 'react-markdown';


export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();
  const [conversation, setConversation] = useState<MessageData[]>([]);
  
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const [state, formAction, isPending] = useActionState(chatAction, { response: null });

  useEffect(() => {
    if (state.response) {
      setConversation(prev => [
        ...prev,
        { role: 'model', content: [{ text: state.response }] },
      ]);
    }
  }, [state]);

  const handleFormAction = (formData: FormData) => {
    const userMessage = formData.get('message') as string;
    if (!userMessage.trim()) return;

    // Immediately update the conversation with the user's message
    setConversation(prev => [
      ...prev,
      { role: 'user', content: [{ text: userMessage }] },
    ]);
    
    // Pass the current state to the action
    const newFormData = new FormData();
    newFormData.append('message', userMessage);
    // Pass the conversation *before* the new user message
    newFormData.append('history', JSON.stringify(conversation)); 

    formAction(newFormData);
    formRef.current?.reset();
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
        // A slight delay to allow the new message to render
        setTimeout(() => {
            const scrollableNode = scrollAreaRef.current?.children[1];
            if(scrollableNode) {
                scrollableNode.scrollTop = scrollableNode.scrollHeight;
            }
        }, 100);
    }
  }, [conversation]);


  if (!user) return null;

  return (
    <>
      <div
        className={cn(
          'fixed bottom-6 right-6 z-50 transition-transform duration-300 ease-in-out',
          isOpen ? 'translate-x-full scale-0' : 'translate-x-0 scale-100'
        )}
      >
        <Button
          size="lg"
          className="rounded-full shadow-lg h-16 w-16"
          onClick={() => setIsOpen(true)}
        >
          <Bot className="h-8 w-8" />
          <span className="sr-only">Open Chatbot</span>
        </Button>
      </div>

      <div
        className={cn(
          'fixed bottom-6 right-6 z-50 transition-transform duration-300 ease-in-out',
          !isOpen && 'translate-y-full scale-0'
        )}
      >
        <Card className="w-[350px] h-[500px] flex flex-col shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
               <div className="p-2 bg-primary/20 rounded-full text-primary">
                    <Bot className="h-6 w-6" />
                </div>
                <div className="grid gap-0.5">
                    <CardTitle className="text-xl font-headline">Career Assistant</CardTitle>
                    <CardDescription>How can I help you today?</CardDescription>
                </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden p-0">
            <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
              <div className="space-y-4">
                {conversation.map((msg, index) => (
                  <div
                    key={index}
                    className={cn(
                      'flex items-start gap-3',
                      msg.role === 'user' && 'justify-end'
                    )}
                  >
                    {msg.role === 'model' && (
                        <div className="p-1.5 bg-primary/20 rounded-full text-primary">
                            <Bot className="h-5 w-5" />
                        </div>
                    )}
                    <div
                      className={cn(
                        'max-w-[75%] rounded-lg p-3 text-sm prose-sm',
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      )}
                    >
                      <ReactMarkdown>{msg.content[0].text ?? ''}</ReactMarkdown>
                    </div>
                  </div>
                ))}
                {isPending && (
                    <div className="flex items-start gap-3">
                         <div className="p-1.5 bg-primary/20 rounded-full text-primary">
                            <Bot className="h-5 w-5" />
                        </div>
                         <div className="bg-muted rounded-lg p-3">
                            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                        </div>
                    </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>
          <CardFooter>
            <form ref={formRef} action={handleFormAction} className="flex w-full items-center gap-2">
              <Input
                name="message"
                placeholder="Ask a question..."
                autoComplete="off"
                disabled={isPending}
              />
              <Button type="submit" size="icon" disabled={isPending}>
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </CardFooter>
        </Card>
      </div>
    </>
  );
}