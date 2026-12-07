.class public final Lro/outy/app/BackCb;
.super Ljava/lang/Object;
.source "BackCb.java"

# interfaces
.implements Landroid/webkit/ValueCallback;

# instance fields
.field private final act:Lro/outy/app/MainActivity;

# direct methods
.method public constructor <init>(Lro/outy/app/MainActivity;)V
    .locals 0

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lro/outy/app/BackCb;->act:Lro/outy/app/MainActivity;

    return-void
.end method

# virtual methods
.method public onReceiveValue(Ljava/lang/Object;)V
    .locals 2

    invoke-static {p1}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    move-result-object v0

    const-string v1, "1"

    invoke-virtual {v1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    if-eqz v0, :minimize

    return-void

    :minimize
    iget-object v0, p0, Lro/outy/app/BackCb;->act:Lro/outy/app/MainActivity;

    const/4 v1, 0x1

    invoke-virtual {v0, v1}, Lro/outy/app/MainActivity;->moveTaskToBack(Z)Z

    return-void
.end method
