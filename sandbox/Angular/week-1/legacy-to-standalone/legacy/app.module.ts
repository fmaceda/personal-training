@NgModule({
  declarations: [AppComponent, TodoItemComponent, TodoListComponent],
  imports: [BrowserModule, FormsModule],
  providers: [TodoService],
  bootstrap: [AppComponent]
})
export class AppModule {}