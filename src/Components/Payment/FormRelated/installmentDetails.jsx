import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/Components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/Components/ui/radio-group";
import { Label } from "@/Components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/Components/ui/table";
import { Badge } from "@/Components/ui/badge";
import { CreditCard } from "lucide-react";

const InstallmentDetails = ({
  details,
  selectedInstallment,
  setSelectedInstallment,
}) => {
  if (!details || details.length === 0) return null;
  const detail = details[0];

  return (
    <Card className="mb-6 bg-card border-muted shadow-sm w-full">
      <CardHeader className="pb-3 px-4 md:px-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Ödeme Seçenekleri
            </CardTitle>
            <CardDescription className="text-[10px] md:text-xs uppercase tracking-wider font-semibold">
              {detail.bankName} - {detail.cardFamilyName}
            </CardDescription>
          </div>
          <Badge variant="outline" className="font-mono bg-muted/30 text-[10px] md:text-xs">
            {detail.cardType}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 px-2 md:px-6">
        <div className="flex flex-wrap gap-2 mb-2 px-2">
          {detail.cardAssociation && (
            <Badge variant="secondary" className="text-[9px] md:text-[10px] uppercase px-1.5 py-0">
              {detail.cardAssociation}
            </Badge>
          )}
          <Badge variant="secondary" className="text-[9px] md:text-[10px] uppercase px-1.5 py-0">
            BIN: {detail.binNumber}
          </Badge>
        </div>

        {detail.installmentPrices && detail.installmentPrices.length > 0 && (
          <RadioGroup
            value={selectedInstallment?.toString()}
            onValueChange={(val) => setSelectedInstallment(parseInt(val))}
          >
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="w-[40px] px-2"></TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider px-2">Taksit</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-right px-2">Aylık</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-wider text-right px-2">Toplam</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {detail.installmentPrices.map((price, index) => {
                    const isSingle = price.installmentNumber === 1;
                    const monthlyPayment = price.totalPrice / price.installmentNumber;
                    
                    return (
                      <TableRow 
                        key={index} 
                        className="cursor-pointer hover:bg-muted/30 transition-colors"
                        onClick={() => setSelectedInstallment(index)}
                      >
                        <TableCell className="px-2">
                          <RadioGroupItem
                            value={index.toString()}
                            id={`inst-${index}`}
                            onClick={(e) => e.stopPropagation()}
                          />
                        </TableCell>
                        <TableCell className="font-medium px-2">
                          <Label
                            htmlFor={`inst-${index}`}
                            className="cursor-pointer block w-full text-xs md:text-sm whitespace-nowrap"
                          >
                            {isSingle ? "Tek Çekim" : `${price.installmentNumber} Taksit`}
                          </Label>
                        </TableCell>
                        <TableCell className="text-right text-[11px] md:text-sm px-2 whitespace-nowrap">
                          {monthlyPayment.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺
                        </TableCell>
                        <TableCell className="text-right font-bold text-[11px] md:text-sm px-2 whitespace-nowrap">
                          {price.totalPrice.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </RadioGroup>
        )}
      </CardContent>
    </Card>
  );
};

export default InstallmentDetails;
