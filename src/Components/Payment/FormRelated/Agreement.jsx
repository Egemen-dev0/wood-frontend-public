import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/Components/ui/dialog";
import { Checkbox } from "@/Components/ui/checkbox";
import { ScrollArea } from "@/Components/ui/scroll-area";

const Agreement = ({ onAgreementChange }) => {
  return (
    <div className="space-y-4 py-4">
      <div className="flex items-start space-x-3 p-4 rounded-xl border bg-muted/5 group">
        <Checkbox 
          id="agreement" 
          onCheckedChange={(checked) => onAgreementChange(checked)}
          className="mt-1"
        />
        <label htmlFor="agreement" className="text-xs leading-relaxed font-medium text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer">
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="text-primary font-bold underline underline-offset-4 hover:text-primary/80 transition-colors"
              >
                Mesafeli Satış Sözleşmesini
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col p-0">
              <DialogHeader className="p-6 border-b">
                <DialogTitle className="text-xl font-black uppercase tracking-tighter italic">Mesafeli Satış Sözleşmesi</DialogTitle>
              </DialogHeader>
              <ScrollArea className="flex-1 p-6">
                <div className="prose prose-sm max-w-none space-y-6 dark:prose-invert font-sans">
                  <section>
                    <h2 className="text-lg font-bold uppercase tracking-tight">MADDE 1 - TARAFLAR</h2>
                    <p className="text-muted-foreground">
                      Bu sözleşme, aşağıda bilgileri bulunan ALICI (Tüketici) ile SATICI (MAĞAZA ADI) 
                      arasında elektronik ortamda gerçekleştirilen satışlar için düzenlenmiştir.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-[11px]">
                      <div className="p-3 rounded-lg bg-muted/50">
                        <h3 className="font-bold uppercase mb-1">SATICI BİLGİLERİ</h3>
                        <p>Ticari Unvan: [MAĞAZA ADI / ŞİRKET UNVANI]</p>
                        <p>Adres: [MAĞAZA ADRESİ]</p>
                        <p>Telefon: [+90 000 000 00 00]</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <h3 className="font-bold uppercase mb-1">ALICI BİLGİLERİ</h3>
                        <p>Sipariş formunda belirtilen kayıtlı bilgiler geçerlidir.</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold uppercase tracking-tight">MADDE 2 - KONU</h2>
                    <p className="text-muted-foreground">
                      Bu sözleşme, anadoludangeldik.com sitesinden yapılan alışverişlerde 
                      6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği gereğince tarafların haklarını düzenler.
                    </p>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold uppercase tracking-tight">MADDE 4 - TESLİMAT</h2>
                    <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                      <li>Ürün, ödeme onayından sonra 7 iş günü içinde kargoya verilir.</li>
                      <li>300 TL ve üzeri kargo Satıcıya aittir.</li>
                    </ul>
                  </section>

                  <section>
                    <h2 className="text-lg font-bold uppercase tracking-tight">MADDE 5 - CAYMA HAKKI</h2>
                    <p className="text-muted-foreground">
                      ALICI, ürünü teslim aldığı tarihten itibaren 7 gün içinde cayma hakkını kullanabilir. 
                      İade edilecek ürünlerin zarar görmemiş ve orijinal ambalajında olması şarttır.
                    </p>
                  </section>
                </div>
              </ScrollArea>
            </DialogContent>
          </Dialog>
          {' '}okudum ve kabul ediyorum.
        </label>
      </div>
    </div>
  );
};

export default Agreement;
