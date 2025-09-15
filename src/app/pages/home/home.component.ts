import { Component, inject } from '@angular/core';
import { FileService } from '../../services/file/file.service';
import { environment } from '../../../environments/environment';
import { RouterModule } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly fileService: FileService = inject(FileService);
  // Method to download the asset file
  async downloadApkFile() {
    try {
      const fileName = 'qc_inspection.apk';
      const fileUrl = `${environment.apiUrl}/files/${fileName}`; // URL of the file you want to download

      const response = await firstValueFrom(
        this.fileService.downloadFile(fileUrl)
      );

      // Convert response to Blob
      const blob = new Blob([response], {
        type: 'application/vnd.android.package-archive',
      });

      // Create a URL for the Blob
      const url = window.URL.createObjectURL(blob);

      // Trigger the download
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();

      // Clean up the URL
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
    }
  }
}
