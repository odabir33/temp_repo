package com.protopilot.app.controller;

import com.protopilot.app.model.Message;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final List<Message> messages = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong();

    public MessageController() {
        messages.add(new Message(counter.incrementAndGet(), "System", "Welcome to the Team Chat!", new Date()));
        messages.add(new Message(counter.incrementAndGet(), "Alice", "Hey everyone! Ready for the meeting?", new Date()));
        messages.add(new Message(counter.incrementAndGet(), "Bob", "Yep, just grabbing some coffee.", new Date()));
    }

    @GetMapping
    public List<Message> getMessages() {
        return messages;
    }

    @PostMapping
    public Message createMessage(@RequestBody Message message) {
        Message newMessage = new Message(counter.incrementAndGet(), message.getUsername(), message.getContent(), new Date());
        messages.add(newMessage);
        return newMessage;
    }
}
