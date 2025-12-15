// "use client"

// // import { useChat, type Message } from "ai/react"
// import { useChat, type UIMessage } from '@ai-sdk/react'
// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { ScrollArea } from "@/components/ui/scroll-area"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { MessageCircle, X, Send, Sparkles } from "lucide-react"
// import { useState, useRef, useEffect } from "react"
// import { cn } from "@/lib/utils"

// export function ChatBot() {
//   const [isOpen, setIsOpen] = useState(false)
//   const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
//     model: openai('gpt-4o'),
//     system: 'You are Zylumine\'s AI Fashion Assistant. You help users find products, give style advice, and answer questions about the store. Your tone is helpful, stylish, and premium.',
//     messages,
//   })
  
//   const scrollRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     if (scrollRef.current) {
//         scrollRef.current.scrollTop = scrollRef.current.scrollHeight
//     }
//   }, [messages])

//   return (
//     <>
//       <Button
//         className={cn(
//             "fixed bottom-4 right-4 h-12 w-12 rounded-full shadow-lg transition-transform hover:scale-105 z-50",
//             isOpen && "hidden"
//         )}
//         onClick={() => setIsOpen(true)}
//       >
//         <MessageCircle className="h-6 w-6" />
//       </Button>

//       {isOpen && (
//         <Card className="fixed bottom-4 right-4 w-[350px] sm:w-[400px] h-[500px] shadow-xl z-50 flex flex-col animate-in slide-in-from-bottom-5 fade-in duration-300">
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
//                 <div className="flex items-center gap-2">
//                     <Sparkles className="h-5 w-5" />
//                     <CardTitle className="text-base">Genie Assistant</CardTitle>
//                 </div>
//                 <Button variant="ghost" size="icon" className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20" onClick={() => setIsOpen(false)}>
//                     <X className="h-5 w-5" />
//                 </Button>
//             </CardHeader>
//             <CardContent className="flex-1 p-0 overflow-hidden">
//                 <ScrollArea className="h-full p-4" ref={scrollRef}>
//                     {messages.length === 0 && (
//                         <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-4 gap-2">
//                             <Sparkles className="h-8 w-8 text-primary/50" />
//                             <p>Hi! I'm Genie. Ask me anything about our products or for style advice!</p>
//                         </div>
//                     )}
//                     <div className="flex flex-col gap-4">
//                         {messages.map((m: Message) => (
//                             <div key={m.id} className={cn("flex gap-2 max-w-[80%]", m.role === 'user' ? "ml-auto flex-row-reverse" : "")}>
//                                 {m.role !== 'user' && (
//                                     <Avatar className="h-8 w-8 border">
//                                         <AvatarFallback className="bg-primary text-primary-foreground text-xs">AI</AvatarFallback>
//                                     </Avatar>
//                                 )}
//                                 <div className={cn("rounded-lg p-3 text-sm", 
//                                     m.role === 'user' 
//                                     ? "bg-primary text-primary-foreground" 
//                                     : "bg-muted"
//                                 )}>
//                                     {m.content}
//                                 </div>
//                             </div>
//                         ))}
//                         {isLoading && messages[messages.length - 1]?.role === 'user' && (
//                             <div className="flex gap-2 max-w-[80%]">
//                                 <Avatar className="h-8 w-8 border">
//                                     <AvatarFallback className="bg-primary text-primary-foreground text-xs">AI</AvatarFallback>
//                                 </Avatar>
//                                 <div className="bg-muted rounded-lg p-3 text-sm flex items-center gap-1">
//                                     <span className="w-1.5 h-1.5 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
//                                     <span className="w-1.5 h-1.5 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
//                                     <span className="w-1.5 h-1.5 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
//                                 </div>
//                             </div>
//                         )}
//                     </div>
//                 </ScrollArea>
//             </CardContent>
//             <CardFooter className="p-3 border-t">
//                 <form onSubmit={handleSubmit} className="flex w-full gap-2">
//                     <Input 
//                         value={input} 
//                         onChange={handleInputChange} 
//                         placeholder="Type a message..." 
//                         className="flex-1"
//                     />
//                     <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
//                         <Send className="h-4 w-4" />
//                     </Button>
//                 </form>
//             </CardFooter>
//         </Card>
//       )}
//     </>
//   )
// }

import React from 'react'

const ChatBot = () => {
  return (
    <div>chat-bot</div>
  )
}

export default ChatBot
