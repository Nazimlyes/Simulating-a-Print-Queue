class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    return this.items.shift() ?? null;
  }

  peek() {
    return this.items[0] ?? null;
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

class PrinterQueue {
  constructor() {
    this.queue = new Queue();
  }

  addJob(name, pages) {
    this.queue.enqueue({ name, pages });
    console.log(`Added: ${name} (${pages} pages)`);
  }

  processJob() {
    if (this.queue.isEmpty()) {
      return console.log("No jobs to print.");
    }
    const job = this.queue.dequeue();
    console.log(`Printing: ${job.name} (${job.pages} pages)`);
  }

  printQueue() {
    if (this.queue.isEmpty()) {
      return console.log("Queue is empty.");
    }
    console.log("Waiting jobs:", this.queue.items);
  }
}


const printer = new PrinterQueue();
printer.addJob("Report.pdf", 10);
printer.addJob("Notes.txt", 2);
printer.addJob("Slides.pptx", 6);

console.log("Next job:", printer.queue.peek());
printer.printQueue();
printer.processJob();
printer.printQueue();
printer.processJob();
printer.processJob();
printer.processJob();