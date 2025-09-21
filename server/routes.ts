import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import nodemailer from "nodemailer";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint for container orchestration
  app.get("/health", (req, res) => {
    res.status(200).json({ 
      status: "healthy", 
      timestamp: new Date().toISOString(),
      uptime: process.uptime() 
    });
  });

  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate the request body
      const validatedData = contactFormSchema.parse(req.body);
      
      // Check if email credentials are configured
      if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || 
          process.env.EMAIL_USER === 'your-email@gmail.com' || 
          process.env.EMAIL_PASS === 'your-app-password') {
        
        // Log the inquiry for manual follow-up
        console.log('=== NEW CONTACT FORM SUBMISSION ===');
        console.log('Name:', validatedData.name);
        console.log('Email:', validatedData.email);
        console.log('Company:', validatedData.company);
        console.log('Inquiry Type:', validatedData.inquiryType);
        console.log('Message:', validatedData.message);
        console.log('Timestamp:', new Date().toISOString());
        console.log('=======================================');
        
        // Return success but indicate manual follow-up needed
        return res.json({ 
          success: true, 
          message: "Thank you for your message! We've received your inquiry and will contact you directly at " + validatedData.email + " within 24 hours."
        });
      }

      // Create email transporter (using Gmail SMTP)
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      // Route to appropriate email based on inquiry type
      let destinationEmail = 'info@bankee.ai'; // default
      switch (validatedData.inquiryType.toLowerCase()) {
        case 'partnership':
          destinationEmail = 'partners@bankee.ai';
          break;
        case 'technical integration':
        case 'technical support':
          destinationEmail = 'help@bankee.ai';
          break;
        case 'enterprise solutions':
          destinationEmail = 'info@bankee.ai';
          break;
        default:
          destinationEmail = 'hello@bankee.ai';
      }

      // Email content
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: destinationEmail,
        subject: `Bankee.ai Contact Form: ${validatedData.inquiryType}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Company:</strong> ${validatedData.company}</p>
          <p><strong>Inquiry Type:</strong> ${validatedData.inquiryType}</p>
          <p><strong>Message:</strong></p>
          <p>${validatedData.message.replace(/\n/g, '<br>')}</p>
          
          <hr>
          <p><em>This message was sent from the Bankee.ai contact form.</em></p>
        `
      };

      // Send email
      await transporter.sendMail(mailOptions);
      
      res.json({ success: true, message: "Message sent successfully" });
    } catch (error) {
      console.error('Contact form error:', error);
      res.status(400).json({ 
        success: false, 
        message: "Thank you for your message! Please contact us directly at hello@bankee.ai for immediate assistance." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
