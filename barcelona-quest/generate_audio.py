from pathlib import Path
import numpy as np
import soundfile as sf
import subprocess
from kokoro import KPipeline
out=Path("barcelona-quest/audio")
out.mkdir(parents=True,exist_ok=True)
pipeline=KPipeline(lang_code="e")
texts={"historia-es":"Bienvenido a Barcelona Quest. Antes de empezar, imagina esta ciudad hace más de dos mil años. En la llanura de Barcelona ya vivían comunidades ibéricas, entre ellas los layetanos. A finales del siglo primero antes de Cristo, durante el gobierno de Augusto, los romanos fundaron Barcino. Todavía puedes encontrar sus murallas y las columnas de su templo en el barrio Gótico. Tras la época romana llegaron los visigodos, un breve período de dominio musulmán y la conquista franca del año 801. En la Edad Media, Barcelona se convirtió en un importante centro comercial del Mediterráneo y de la Corona de Aragón. Sus iglesias, palacios y calles estrechas conservan aquella memoria. En 1714, la ciudad cayó tras un largo asedio durante la Guerra de Sucesión española. En el siglo diecinueve, la industrialización transformó Barcelona. Se derribaron las murallas y en 1859 se aprobó el plan de Ildefons Cerdà, origen del Eixample y sus características manzanas. Las exposiciones de 1888 y 1929 impulsaron nuevas transformaciones urbanas. En aquella Barcelona industrial surgió el modernismo, con arquitectos como Gaudí, Domènech i Montaner y Puig i Cadafalch. El siglo veinte trajo la Guerra Civil, la dictadura franquista y la recuperación democrática. En 1992, los Juegos Olímpicos renovaron el frente marítimo y proyectaron la ciudad al mundo. Hoy Barcelona sigue cambiando. Cada calle guarda una parte de esta historia. Te invitamos a descubrirla, paso a paso.","casa-batllo-es":"Bienvenido a Barcelona Quest. Estás frente a la Casa Batlló, una de las obras más sorprendentes de Antoni Gaudí. Levanta la mirada. Fíjate en los balcones: ¿no te recuerdan a unas máscaras? Entre 1904 y 1906, Gaudí transformó este edificio en una obra de arte. Ahora observa el tejado. Sus escamas de colores parecen dibujar el lomo de un dragón. Una interpretación popular lo relaciona con la leyenda de Sant Jordi. La torre coronada por una cruz representaría la espada del caballero. Antes de continuar, intenta descubrir tres detalles de la fachada que te recuerden a la naturaleza. Barcelona está llena de secretos. ¡Sigamos descubriéndolos!"}
for name, text in texts.items():
    chunks=[audio.numpy() if hasattr(audio,"numpy") else np.asarray(audio) for _,_,audio in pipeline(text,voice="ef_dora",speed=0.95) if audio is not None]
    assert chunks
    samples=np.concatenate(chunks)
    assert len(samples)/24000 > 35, name
    wav=out/(name+".wav")
    sf.write(wav,samples,24000)
    subprocess.run(["ffmpeg","-y","-i",str(wav),"-codec:a","libmp3lame","-b:a","96k",str(out/(name+".mp3"))],check=True)
    wav.unlink()
    print(name,len(samples)/24000)
