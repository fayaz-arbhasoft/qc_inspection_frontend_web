import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { firstValueFrom, Subject, takeUntil } from 'rxjs';
import { InspectionService } from '../../services/inspection/inspection.service';

@Component({
  selector: 'app-inpsection-view',
  standalone: true,
  imports: [],
  templateUrl: './inpsection-view.component.html',
  styleUrl: './inpsection-view.component.scss',
})
export class InpsectionViewComponent implements OnInit {
  private readonly inspectionService: InspectionService =
    inject(InspectionService);
  private readonly route: ActivatedRoute = inject(ActivatedRoute);
  private destroy$ = new Subject();

  id: string = '';

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      this.id = params.get('id') as string;
    });
  }

  async downloadPdf() {
    const response = await firstValueFrom(
      this.inspectionService.getInspectionPdf(this.id)
    );

    // Convert response to Blob
    const blob = new Blob([response], { type: 'application/pdf' });

    // Create a Blob URL
    const url = URL.createObjectURL(blob);

    // Open the Blob URL in a new tab
    window.open(url, '_blank');
  }

  async generatePDF() {
    const fileWidth = 200;
    let doc = new jsPDF('p', 'mm', 'a4');
    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();
    const start = 10;

    const fontSize = 12;
    const lineHeight = 1.3;

    const padding = 2;
    const lineSpace =
      doc.getTextDimensions('123', { fontSize: 12 }).h + lineHeight;
    const imageData = await this.loadImage(
      'https://images.pexels.com/photos/29569149/pexels-photo-29569149/free-photo-of-elegant-dessert-in-a-jar-with-pistachios-and-flower.jpeg?auto=compress&cs=tinysrgb&w=1200&lazy=load'
    );

    doc.rect(10, 15, width - 20, height - 30);
    doc.rect(10, 15, 10, 10);
    doc.text('1', 13.5, 22);
    doc.rect(20, 15, 100, 10);
    doc.text('SOME TASK', 23.5, 22);
    // doc.addImage(
    //   imageData.data,
    //   'JPEG',
    //   10,
    //   10,
    //   imageData.width * 0.02,
    //   imageData.height * 0.02
    // );

    // Table Content with Image URLs
    const tableData = [
      {
        name: 'Item 1',
        description: 'Description 1',
        imageUrl: 'img',
      },
      {
        name: 'Item 2',
        description: 'Description 2',
        imageUrl: 'img',
      },
      {
        name: 'Item 3',
        description: 'Description 3',
        imageUrl: 'img',
      },
    ];

    const tableHeaders = ['Name', 'Description', 'Image'];

    // autoTable(doc, {
    //   head: [tableHeaders],
    //   body: tableData.map((row) => [row.name, row.description, ""]),
    //   styles: { minCellHeight: 30 },
    //   didDrawCell: (data) => {
    //     if (data.row.index > 0 && data.column.index === 2 && data.cell.raw) {
    //       // If the column is the 'Image' column and has a valid image URL
    //       const imgUrl: string = data.cell.raw as string;

    //       // this.loadImage(imgUrl).then((imgData) => {

    //       // });
    //       // Add Image to the Cell
    //       const xPos = data.cell.x + 5; // Add padding
    //       const yPos = data.cell.y + 5; // Add padding
    //       const imgWidth = 20; // Width of the image
    //       const imgHeight = 30; // Height of the image
    //       doc.addImage(imageData, 'JPEG', xPos, yPos, imgWidth, imgHeight);
    //     }
    //   },
    //   // styles: {
    //   //   cellPadding: 5, // Padding inside cells
    //   //   fontSize: 10,
    //   // },
    // });

    // Add Header
    doc.setFontSize(16);
    doc.text('QC Inspection Report', 105, 10, { align: 'center' });

    // Open PDF in a New Tab
    const pdfOutput = doc.output('blob');
    const pdfUrl = URL.createObjectURL(pdfOutput);
    window.open(pdfUrl, '_blank');
  }

  // Helper function to load image as Base64
  loadImage(url: string): Promise<{
    data: string;
    height: number;
    width: number;
  }> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'Anonymous'; // Prevent CORS issues
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          resolve({
            data: canvas.toDataURL('image/png'),
            height: img.height,
            width: img.width,
          });
        } else {
          reject('Failed to create canvas context');
        }
      };
      img.onerror = reject;
      img.src = url;
    });
  }
}
