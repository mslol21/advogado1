"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Contato() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        {/* Header */}
        <section className="bg-primary text-primary-foreground py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay" />
          <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Fale Conosco</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed">
              Demonstração do contato: não há atendimento jurídico nem envio de dados. Use somente informações fictícias.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Contact Info & Map */}
              <div className="space-y-12">
                <div>
                  <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Informações de Contato</h2>
                  <div className="grid gap-6">
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-1">Endereço</h4>
                        <p className="text-muted-foreground">Endereço a configurar</p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <Phone className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-1">Telefone</h4>
                        <p className="text-muted-foreground">Telefone a configurar</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <Mail className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-1">E-mail</h4>
                        <p className="text-muted-foreground">E-mail a configurar</p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                        <Clock className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground mb-1">Horário de Atendimento</h4>
                        <p className="text-muted-foreground">Horários a configurar</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden shadow-lg border border-border/50 h-[300px]">
                  {/* Map Placeholder using iframe (Google Maps embed) */}
                  <p className="flex h-full items-center justify-center text-muted-foreground">Mapa demonstrativo, sem endereço configurado.</p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-card p-8 md:p-10 rounded-3xl shadow-xl border border-border/50">
                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Formulário demonstrativo</h2>
                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); window.alert("Simulação concluída. Nenhuma mensagem foi enviada."); }}>
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input id="name" placeholder="Digite seu nome" className="h-12 bg-background" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input id="email" type="email" placeholder="seu@email.com" className="h-12 bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefone / WhatsApp</Label>
                      <Input id="phone" placeholder="(00) 00000-0000" className="h-12 bg-background" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">Assunto</Label>
                    <Input id="subject" placeholder="Qual o motivo do contato?" className="h-12 bg-background" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensagem</Label>
                    <textarea 
                      id="message" 
                      rows={5}
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      placeholder="Digite somente um exemplo fictício"
                    ></textarea>
                  </div>

                  <Button type="submit" className="w-full h-14 text-base bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Send className="mr-2 h-5 w-5" />
                    Simular mensagem
                  </Button>

                  <div className="relative my-8">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">ou</span>
                    </div>
                  </div>

                  <Button disabled type="button" variant="outline" className="w-full h-14 text-base bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 border-[#25D366]/20">
                    <MessageSquare className="mr-2 h-5 w-5" />
                    WhatsApp não configurado
                  </Button>
                </form>
              </div>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
