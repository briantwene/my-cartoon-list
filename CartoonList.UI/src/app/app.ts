import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { TestMessage } from 'rxjs/internal/testing/TestMessage';
import { Cartoon, TestMesssage } from './models';
import { CartoonService } from './services/cartoon.service';
import { CartoonCard } from './components/cartoon-card/cartoon-card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('cartoonlist-ui');
}
