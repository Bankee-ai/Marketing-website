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
    let validatedData: any;
    let destinationEmail = 'hello@bankee.ai';
    
    try {
      // Validate the request body
      validatedData = contactFormSchema.parse(req.body);
      
      // Debug log to check credentials (without exposing the actual password)
      console.log('EMAIL_USER configured:', !!process.env.EMAIL_USER);
      console.log('EMAIL_PASS configured:', !!process.env.EMAIL_PASS);
      console.log('EMAIL_USER value starts with:', process.env.EMAIL_USER?.substring(0, 3) + '...');
      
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

      // Create email transporter with more robust configuration
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        },
        tls: {
          rejectUnauthorized: false
        }
      });

      // Route to appropriate email based on inquiry type
      destinationEmail = 'info@bankee.ai'; // default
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

      // Test the connection first
      console.log('Testing SMTP connection...');
      try {
        await transporter.verify();
        console.log('SMTP connection verified successfully');
      } catch (verifyError) {
        console.error('SMTP verification failed:', verifyError);
        // Continue anyway in case verify() doesn't work but sendMail() does
      }

      // Send email
      console.log(`Attempting to send email to: ${destinationEmail}`);
      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully!');
      
      res.json({ success: true, message: "Message sent successfully" });
    } catch (error: any) {
      console.error('Contact form error:', error);
      
      // If this is an authentication error, log the submission for manual follow-up
      if (error?.code === 'EAUTH' || error?.responseCode === 535) {
        console.log('=== EMAIL AUTH FAILED - LOGGING SUBMISSION FOR MANUAL FOLLOW-UP ===');
        console.log('Name:', validatedData.name);
        console.log('Email:', validatedData.email);
        console.log('Company:', validatedData.company);
        console.log('Inquiry Type:', validatedData.inquiryType);
        console.log('Message:', validatedData.message);
        console.log('Intended Destination:', destinationEmail);
        console.log('Timestamp:', new Date().toISOString());
        console.log('Auth Error:', error?.message || 'Unknown auth error');
        console.log('================================================================');
        
        // Return success to user but mention manual follow-up
        return res.json({ 
          success: true, 
          message: "Thank you for your message! We've received your inquiry and will contact you directly at " + validatedData.email + " within 24 hours."
        });
      }
      
      res.status(400).json({ 
        success: false, 
        message: "Thank you for your message! Please contact us directly at hello@bankee.ai for immediate assistance." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
