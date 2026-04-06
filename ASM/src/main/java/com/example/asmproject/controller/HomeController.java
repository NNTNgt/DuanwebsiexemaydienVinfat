package com.example.asmproject.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {

    @GetMapping("/")
    public String home(Model model) {
        model.addAttribute("activePage", "products");
        return "index";
    }

    @GetMapping("/san-pham/vero-x")
    public String veroX(Model model) {
        model.addAttribute("activePage", "products");
        return "product-detail";
    }
}

