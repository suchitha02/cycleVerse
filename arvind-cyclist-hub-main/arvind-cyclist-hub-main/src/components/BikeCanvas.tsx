export const BikeCanvas = () => {
  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 bg-background">
      <div className="text-center max-w-2xl space-y-6">
        <h1 className="text-5xl font-bold text-primary mb-4">
          Start Building Your Dream Bike
        </h1>
        
        <p className="text-xl text-muted-foreground">
          Select parts from the categories on the left to start customizing your bike
        </p>
        
        <div className="mt-8 p-6 bg-card rounded-xl border border-border">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold">Tip:</span> Drag and drop parts to position them, double-click to remove
          </p>
        </div>

        <div className="mt-12 text-xs text-muted-foreground">
          Drag to position • Click to select • Double-click to remove
        </div>
      </div>
    </main>
  );
};
